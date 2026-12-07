(function () {
    const GUEST_KEY = 'sanmita_cart_guest';
    const LEGACY_KEY = 'sanmita_cart';
    let syncChain = Promise.resolve();

    function currentUser() {
        return window.SanmitaAuth && window.SanmitaAuth.user ? window.SanmitaAuth.user : null;
    }

    function userKey(userId) {
        return `sanmita_cart_user_${userId}`;
    }

    function readCart(key) {
        try {
            const parsed = JSON.parse(localStorage.getItem(key) || '[]');
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            return [];
        }
    }

    function writeCart(key, cart) {
        try {
            localStorage.setItem(key, JSON.stringify(cart));
        } catch (error) {
            console.warn('Could not save cart locally:', error);
        }
    }

    function lineId(item) {
        return item.lineId || `${item.id}:${item.weight || '1kg'}`;
    }

    function mergeCarts(base, extra) {
        const merged = (base || []).map((item) => ({ ...item }));
        (extra || []).forEach((item) => {
            const incoming = { ...item };
            const existing = merged.find((entry) => lineId(entry) === lineId(incoming));
            if (existing) {
                existing.qty = (Number(existing.qty) || 0) + (Number(incoming.qty) || 0);
                if (incoming.price) existing.price = incoming.price;
                if (incoming.image) existing.image = incoming.image;
                if (incoming.name) existing.name = incoming.name;
            } else {
                merged.push(incoming);
            }
        });
        return merged;
    }

    function migrateLegacyCart() {
        try {
            const legacy = readCart(LEGACY_KEY);
            if (legacy.length) {
                const guest = readCart(GUEST_KEY);
                writeCart(GUEST_KEY, mergeCarts(legacy, guest));
                localStorage.removeItem(LEGACY_KEY);
            }
        } catch (error) {
            // ignore
        }
    }

    function getCart() {
        const user = currentUser();
        if (user) {
            const cached = readCart(userKey(user.id));
            if (cached.length) return cached;
            const guest = readCart(GUEST_KEY);
            if (guest.length) return guest;
            return [];
        }
        return readCart(GUEST_KEY);
    }

    function saveCart(cart) {
        const items = Array.isArray(cart) ? cart : [];
        const user = currentUser();
        if (user) {
            writeCart(userKey(user.id), items);
            queueUserCartSync(user.id, items);
        } else {
            writeCart(GUEST_KEY, items);
        }
        window.dispatchEvent(new CustomEvent('sanmita:cart', { detail: { cart: items } }));
    }

    function clearCart() {
        const user = currentUser();
        writeCart(GUEST_KEY, []);
        if (user) {
            writeCart(userKey(user.id), []);
            queueUserCartSync(user.id, []);
        }
        window.dispatchEvent(new CustomEvent('sanmita:cart', { detail: { cart: [] } }));
    }

    async function waitForClient() {
        for (let attempt = 0; attempt < 60; attempt += 1) {
            if (window.supabaseClient) return window.supabaseClient;
            await new Promise((resolve) => setTimeout(resolve, 100));
        }
        return null;
    }

    async function fetchUserCart(userId) {
        const client = await waitForClient();
        if (!client) return null;
        try {
            const { data, error } = await client
                .from('user_carts')
                .select('items')
                .eq('user_id', userId)
                .maybeSingle();
            if (error) {
                console.warn('Could not load account cart:', error.message);
                return null;
            }
            return Array.isArray(data?.items) ? data.items : [];
        } catch (error) {
            console.warn('Could not load account cart:', error);
            return null;
        }
    }

    async function upsertUserCart(userId, cart) {
        const client = await waitForClient();
        if (!client) return false;
        try {
            const { error } = await client
                .from('user_carts')
                .upsert([{ user_id: userId, items: cart, updated_at: new Date().toISOString() }], { onConflict: 'user_id' });
            if (error) {
                console.warn('Could not sync account cart:', error.message);
                return false;
            }
            return true;
        } catch (error) {
            console.warn('Could not sync account cart:', error);
            return false;
        }
    }

    function queueUserCartSync(userId, cart) {
        syncChain = syncChain
            .then(() => upsertUserCart(userId, cart))
            .catch(() => false);
        return syncChain;
    }

    let signInPromise = null;
    let signInUserId = null;

    async function doHandleSignIn(user) {
        const localUserCart = readCart(userKey(user.id));
        const remoteCart = await fetchUserCart(user.id);
        let base = Array.isArray(remoteCart) && remoteCart.length ? remoteCart : localUserCart;

        const guest = readCart(GUEST_KEY);
        if (guest.length) {
            base = mergeCarts(base, guest);
            writeCart(GUEST_KEY, []);
        }

        writeCart(userKey(user.id), base);
        await queueUserCartSync(user.id, base);
        window.dispatchEvent(new CustomEvent('sanmita:cart', { detail: { cart: base } }));
        return base;
    }

    function handleSignIn(user) {
        if (!user) return Promise.resolve(getCart());
        if (signInPromise && signInUserId === user.id) return signInPromise;
        signInUserId = user.id;
        signInPromise = doHandleSignIn(user).finally(() => {
            signInPromise = null;
            signInUserId = null;
        });
        return signInPromise;
    }

    async function loadForCurrentUser() {
        migrateLegacyCart();
        const user = currentUser();
        if (!user) return getCart();
        return handleSignIn(user);
    }

    migrateLegacyCart();

    window.SanmitaCart = {
        getCart,
        saveCart,
        clearCart,
        loadForCurrentUser,
        handleSignIn,
        getGuestCart: () => readCart(GUEST_KEY),
        clearGuestCart: () => writeCart(GUEST_KEY, [])
    };
})();
