export type JwtPair = { access: string; refresh: string };

const ACCESS = "access_token";
const REFRESH = "refresh_token";

export const TokenStorage = {
    getAccess(): string | null { return localStorage.getItem(ACCESS); },
    getRefresh(): string | null { return localStorage.getItem(REFRESH); },
    setTokens(t: JwtPair) {
        localStorage.setItem(ACCESS, t.access);
        localStorage.setItem(REFRESH, t.refresh);
    },
    setAccess(access: string) { localStorage.setItem(ACCESS, access); },
    clear() { localStorage.removeItem(ACCESS); localStorage.removeItem(REFRESH); },
};
