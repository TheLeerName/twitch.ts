import * as Main from "../../..";
import { Session, Guest, AudioSettings, VideoSettings } from "./get";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes scope `channel:manage:guest_star`. It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** The ID of the broadcaster you want to end a Guest Star session for. Provided `broadcaster_id` must match the `user_id` in the auth token. */
	broadcaster_id: string;
	/** ID for the session to end on behalf of the broadcaster. */
	session_id: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	/** Summary of the session details when the session was ended. */
	data: [Session];
}

export { Session, Guest, AudioSettings, VideoSettings };

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "guest_star/session",
		method: "DELETE",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			broadcaster_id: params.broadcaster_id,
			session_id: params.session_id,
		},
		...params.config,
	};
}

/**
 * ## [End Guest Star Session](https://dev.twitch.tv/docs/api/reference/#end-guest-star-session)
 * Performs the same action as if the host clicked the "End Call" button in the Guest Star UI. Programmatically ends a Guest Star session on behalf of the broadcaster.

 * ### Response Codes
 * Code|Meaning
 * -|-
 * 200 OK|Successfully ended the Guest Star session.
 * 400 Bad Request|Missing `broadcaster_id`
 * ㅤ|Missing or invalid `session_id`
 * ㅤ|Session has already been ended
 * 401 Unauthorized|The ID in `broadcaster_id` must match the user ID in the user access token.
 * 403 Forbidden|Insufficient authorization for ending session
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}