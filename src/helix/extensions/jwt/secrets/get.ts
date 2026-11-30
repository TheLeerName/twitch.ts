import * as Main from "../../../..";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * A signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to **external**.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** The ID of the extension whose shared secrets you want to get. */
	extension_id: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	/** The list of shared secrets that the extension created. */
	data: Secrets[];
}

export interface Secrets {
	/** **Integer**. The version number that identifies this definition of the secret’s data. */
	format_version: number;
	/** The list of secrets. */
	secrets: {
		/** The secret, base64-encoded. Decode it to get the key that you use to sign and verify JWTs. */
		content: string;
		/** The UTC date and time (in RFC3339 format) that you may begin using this secret to sign a JWT. */
		active_at: string;
		/** The UTC date and time (in RFC3339 format) that you must stop using this secret to decode a JWT. */
		expires_at: string;
	}[];
}

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "extensions/jwt/secrets",
		method: "GET",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			extension_id: params.extension_id,
		},
		...params.config,
	};
}

/**
 * ## [Get Extension Secrets](https://dev.twitch.tv/docs/api/reference/#get-extension-secrets)
 * Gets an extension’s list of shared secrets.

 * ### Response Codes
 * Code|Description
 * -|-
 * 200 OK|Successfully retrieved the list of secrets.
 * 400 Bad Request|The `extension_id` query parameter is required.
 * 401 Unauthorized|The Authorization header is required and must specify a JWT token.
 * ㅤ|The JWT token is not valid.
 * ㅤ|The `user_id` field in the JWT must contain the ID of the user that owns the extension.
 * ㅤ|The Client-Id header is required.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}