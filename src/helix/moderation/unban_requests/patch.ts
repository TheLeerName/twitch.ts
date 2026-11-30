import * as Main from "../../..";
import { UnbanRequest } from "./get";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes scope `moderator:manage:unban_requests`. It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** The ID of the broadcaster whose channel is approving or denying the unban request. */
	broadcaster_id: string;
	/** The ID of the broadcaster or a user that has permission to moderate the broadcaster’s unban requests. This ID must match the user ID in the user access token. */
	moderator_id: string;
	/** The ID of the Unban Request to resolve. */
	unban_request_id: string;
	/**
	 * Resolution status. 
	 * - approved
	 * - denied
	 */
	status: "approved" | "denied";
	/** Message supplied by the unban request resolver. The message is limited to a maximum of 500 characters. */
	resolution_text?: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	data: [UnbanRequest];
}

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "moderation/unban_requests",
		method: "PATCH",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			broadcaster_id: params.broadcaster_id,
			moderator_id: params.moderator_id,
			unban_request_id: params.unban_request_id,
			status: params.status,
			resolution_text: params.resolution_text,
		},
		...params.config,
	};
}

/**
 * ## [Resolve Unban Requests](https://dev.twitch.tv/docs/api/reference/#resolve-unban-requests)
 * Resolves an unban request by approving or denying it.

 * ### Response Codes
 * HTTP Code|Description
 * -|-
 * 200 OK|Successfully resolved the unban request.
 * 400 Bad Request|The `broadcaster_id` query parameter is required.
 * ㅤ|The ID in the `broadcaster_id` query parameter is not valid.
 * ㅤ|The `moderator_id` query parameter is required.
 * ㅤ|The ID in the `moderator_id` query parameter is not valid.
 * ㅤ|The `unban_request_id` query parameter is required.
 * ㅤ|The `status` query parameter is required.
 * ㅤ|The value in the `status` query parameter is not valid.
 * ㅤ|Invalid requested update
 * 401 Unauthorized|The ID in `moderator_id` must match the user ID in the user access token.
 * ㅤ|The user in `moderator_id` is not the broadcaster or a moderator with permission to resolve the broadcaster's unban requests.
 * ㅤ|The Authorization header is required and must contain a user access token.
 * ㅤ|The user access token must include the **moderator:manage:unban_requests** scope.
 * ㅤ|The access token is not valid.
 * ㅤ|The client ID specified in the Client-Id header does not match the client ID specified in the access token.
 * 404 Not Found|The unban request ID was not found.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}