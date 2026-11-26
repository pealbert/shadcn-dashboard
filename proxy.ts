import NextAuth from "next-auth";

import authConfig from "./auth.config";

const { auth } = NextAuth(authConfig);

export const proxy = auth((request) => {
	if (!request.auth) {
		return Response.redirect(new URL("/", request.url));
	}
});

export const config = { matcher: ["/dashboard/:path*"] };
