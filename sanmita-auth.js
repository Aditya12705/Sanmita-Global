(function () {
    const state = { user: null };
    let previousUserId = null;

    async function waitForClient() {
        for (let attempt = 0; attempt < 60; attempt += 1) {
            if (window.supabaseClient) return window.supabaseClient;
            await new Promise((resolve) => setTimeout(resolve, 100));
        }
        return null;
    }

    function setUser(user) {
        state.user = user || null;
        updateAccountUI();
        window.dispatchEvent(new CustomEvent('sanmita:auth', { detail: { user: state.user } }));
    }

    function updateAccountUI() {
        const trigger = document.getElementById('account-trigger');
        const label = document.getElementById('account-label');
        if (!trigger) return;

        if (state.user) {
            const meta = state.user.user_metadata || {};
            const name = (meta.full_name || meta.name || state.user.email || 'Account').trim();
            const firstName = name.split(' ')[0];
            if (label) label.textContent = firstName.length > 14 ? 'Account' : firstName;
            trigger.href = '/account';
            trigger.title = `Signed in as ${state.user.email || name}`;
            trigger.classList.add('is-signed-in');
        } else {
            if (label) label.textContent = 'Sign in';
            const current = window.location.pathname + window.location.search;
            trigger.href = `/login?redirect=${encodeURIComponent(current)}`;
            trigger.title = 'Sign in or create an account';
            trigger.classList.remove('is-signed-in');
        }
    }

    async function ensureProfile(user) {
        const client = await waitForClient();
        if (!client || !user) return;
        try {
            const meta = user.user_metadata || {};
            const fullName = (meta.full_name || meta.name || '').trim();
            const phone = (meta.phone || '').trim();
            const { data: existing } = await client
                .from('profiles')
                .select('id, full_name, phone')
                .eq('id', user.id)
                .maybeSingle();

            if (!existing) {
                await client.from('profiles').insert([{ id: user.id, full_name: fullName, phone }]);
            } else if ((!existing.full_name && fullName) || (!existing.phone && phone)) {
                await client.from('profiles').update({
                    full_name: existing.full_name || fullName,
                    phone: existing.phone || phone
                }).eq('id', user.id);
            }
        } catch (error) {
            console.warn('Profile sync skipped:', error.message || error);
        }
    }

    async function signIn(email, password) {
        const client = await waitForClient();
        if (!client) return { error: { message: 'Sign in is not available right now.' } };
        return client.auth.signInWithPassword({ email, password });
    }

    async function signUp({ fullName, email, password, phone }) {
        const client = await waitForClient();
        if (!client) return { error: { message: 'Account creation is not available right now.' } };
        return client.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName || '',
                    phone: phone || ''
                }
            }
        });
    }

    function authCallbackPath() {
        const host = window.location.hostname;
        if (host === 'localhost' || host === '127.0.0.1' || window.location.protocol === 'file:' || window.location.pathname.endsWith('.html')) {
            return '/auth.html';
        }
        return '/login';
    }

    function authCallbackUrl(redirectTarget) {
        const target = redirectTarget || (window.location.pathname + window.location.search);
        return `${window.location.origin}${authCallbackPath()}?redirect=${encodeURIComponent(target)}`;
    }

    async function signInWithGoogle(redirectTarget) {
        const client = await waitForClient();
        if (!client) throw new Error('Google sign in is not available right now.');
        return client.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: authCallbackUrl(redirectTarget)
            }
        });
    }

    async function signOut() {
        const client = await waitForClient();
        if (!client) return { error: { message: 'Sign out is not available right now.' } };
        const result = await client.auth.signOut();
        setUser(null);
        return result;
    }

    function requireAuth(redirect) {
        if (state.user) return true;
        const target = redirect || (window.location.pathname + window.location.search);
        window.location.href = `/login?redirect=${encodeURIComponent(target)}`;
        return false;
    }

    const ready = (async () => {
        const client = await waitForClient();
        if (!client) {
            updateAccountUI();
            return false;
        }
        try {
            const { data } = await client.auth.getSession();
            const user = data?.session?.user || null;
            previousUserId = user?.id || null;
            setUser(user);
            if (user) await ensureProfile(user);
        } catch (error) {
            console.warn('Could not restore session:', error);
            updateAccountUI();
        }

        client.auth.onAuthStateChange((event, session) => {
            const user = session?.user || null;
            const userId = user?.id || null;

            if (event === 'SIGNED_IN' && user && previousUserId !== userId) {
                setUser(user);
                ensureProfile(user);
                if (window.SanmitaCart) {
                    window.SanmitaCart.handleSignIn(user).then(() => {
                        window.dispatchEvent(new CustomEvent('sanmita:auth', { detail: { user } }));
                    });
                }
            } else if (event === 'SIGNED_OUT') {
                previousUserId = null;
                setUser(null);
            } else if (event === 'INITIAL_SESSION' || event === 'TOKEN_REFRESHED') {
                setUser(user);
            }

            previousUserId = userId;
        });

        return true;
    })();

    window.SanmitaAuth = {
        get user() { return state.user; },
        ready,
        signIn,
        signUp,
        signInWithGoogle,
        signOut,
        requireAuth,
        updateAccountUI
    };
})();
