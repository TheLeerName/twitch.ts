import * as Main from "../..";
import { Poll as _Poll } from "./get";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes scope `channel:manage:polls`. It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestBody {
	/** The ID of the broadcaster that’s running the poll. This ID must match the user ID in the user access token. */
	broadcaster_id: string;
	/** The ID of the poll to update. */
	id: string;
	/**
	 * The status to set the poll to. Possible case-sensitive values are:
	 * - TERMINATED — Ends the poll before the poll is scheduled to end. The poll remains publicly visible.
	 * - ARCHIVED — Ends the poll before the poll is scheduled to end, and then archives it so it's no longer publicly visible.
	 */
	status: "TERMINATED" | "ARCHIVED";
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestBody;

export interface ResponseBody {
	/** A list that contains the poll that you ended. */
	data: [Poll];
}

export interface Poll extends Omit<_Poll, "status"> {
	/**
	 * The poll's status. Valid values are:
	 * - ACTIVE — The poll is running.
	 * - COMPLETED — The poll ended on schedule (see the `duration` field).
	 * - TERMINATED — The poll was terminated before its scheduled end.
	 * - ARCHIVED — The poll has been archived and is no longer visible on the channel.
	 * - MODERATED — The poll was deleted.
	 * - INVALID — Something went wrong while determining the state.
	 */
	status: "ACTIVE" | "COMPLETED" | "TERMINATED" | "ARCHIVED" | "MODERATED" | "INVALID";
}

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "polls",
		method: "PATCH",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
			"content-type": "application/json",
		},
		data: JSON.stringify({
			broadcaster_id: params.broadcaster_id,
			id: params.id,
			status: params.status,
		}),
		...params.config,
	};
}

/**
 * ## [End Poll](https://dev.twitch.tv/docs/api/reference/#end-poll)
 * Ends an active poll. You have the option to end it or end it and archive it.

 * ### Response Codes
 * Code|Description
 * -|-
 * 200 OK|Successfully ended the poll.
 * 400 Bad Request|The `broadcaster_id` field is required.
 * ㅤ|The `id` field is required.
 * ㅤ|The `status` field is required.
 * ㅤ|The value in the `status` field is not valid.
 * ㅤ|To terminate the poll, its status must be ACTIVE.
 * ㅤ|To archive the poll, its status must be ACTIVE, COMPLETED, or TERMINATED.
 * 401 Unauthorized|The ID in `broadcaster_id` must match the user ID in the user access token.
 * ㅤ|The Authorization header is required and must contain a user access token.
 * ㅤ|The user access token must include the **channel:manage:polls** scope.
 * ㅤ|The access token is not valid.
 * ㅤ|The client ID specified in the Client-Id header must match the client ID specified in the access token.
 * 403 Forbidden|The poll in the `id` field belongs to another broadcaster.
 * ㅤ|The poll in the `id` field was deleted (its status is MODERATED).
 * 404 Not Found|The poll in the `id` field was not found.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}