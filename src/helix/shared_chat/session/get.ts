import * as Main from "../../..";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) or [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** The User ID of the channel broadcaster. */
	broadcaster_id: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	data: [Session];
}

export interface Session {
	/** The unique identifier for the shared chat session. */
	session_id: string;
	/** The User ID of the host channel. */
	host_broadcaster_id: string;
	/** The list of participants in the session. */
	participants: object[];
	/** The User ID of the participant channel. */
	broadcaster_id: string;
	/** The UTC date and time (in RFC3339 format) for when the session was created. */
	created_at: string;
	/** The UTC date and time (in RFC3339 format) for when the session was last updated. */
	updated_at: string;
}

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "shared_chat/session",
		method: "GET",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			broadcaster_id: params.broadcaster_id,
		},
		...params.config,
	};
}

/**
 * ## [Get Shared Chat Session](https://dev.twitch.tv/docs/api/reference/#get-shared-chat-session)
 * Retrieves the active shared chat session for a channel.

 * ### Response Codes
 * Code|Description
 * -|-
 * 200 OK|Successfully retrieved the shared chat session. Returns an empty array if the `broadcaster_id` in the request isn’t in a shared chat session.
 * 400 Bad Request|The ID in the `broadcaster_id` query parameter is not valid.
 * ㅤ|The ID in the `broadcaster_id` query parameter is not valid.
 * 401 Unauthorized|The OAuth token is not valid.
 * ㅤ|The Authorization header is required and must contain a user access token.
 * 500 Internal Error|Internal Server Error.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}