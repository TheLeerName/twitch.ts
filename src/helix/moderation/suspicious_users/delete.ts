import * as Main from "../../..";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) or [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) that includes scope `moderator:manage:suspicious_users`. It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** The user ID of the broadcaster, indicating the channel where the status is being removed. */
	broadcaster_id: string;
	/** The user ID of the moderator who is removing the status. */
	moderator_id: string;
	/** The ID of the user having the suspicious status removed. */
	user_id: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	/** An array with one object containing information about the suspicious user action. */
	data: [SuspiciousUser];
}

export interface SuspiciousUser {
	/** The ID of the user having the suspicious status removed. */
	user_id: string;
	/** The user ID of the broadcaster indicating in which channel the status is being removed. */
	broadcaster_id: string;
	/** The user ID of the moderator who modified the last status. */
	moderator_id: string;
	/** The timestamp of the last time this user’s status was updated. */
	updated_at: string;
	/** The type of suspicious status. Possible values are: NO_TREATMENT */
	status: "NO_TREATMENT";
	/** An array of strings representing the type(s) of suspicious user this is. Possible values are: MANUALLY_ADDED, DETECTED_BAN_EVADER, DETECTED_SUS_CHATTER, BANNED_IN_SHARED_CHANNEL */
	types: ("MANUALLY_ADDED" | "DETECTED_BAN_EVADER" | "DETECTED_SUS_CHATTER" | "BANNED_IN_SHARED_CHANNEL")[];
}

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "moderation/suspicious_users",
		method: "DELETE",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			broadcaster_id: params.broadcaster_id,
			moderator_id: params.moderator_id,
			user_id: params.user_id,
		},
		...params.config,
	};
}

/**
 * ## [Remove Suspicious Status From Chat User](https://dev.twitch.tv/docs/api/reference/#remove-suspicious-status-from-chat-user)
 * Remove a suspicious user status from a chatter on broadcaster’s channel.

 * ### Response Codes
 * Code|Description
 * -|-
 * 200 OK|Successfully removed a suspicious user status.
 * 400 Bad Request|Validation errors: Missing required fields.
 * ㅤ|The status update is not allowed for this user.
 * 401 Unauthorized|The ID in `moderator_id` must match the user ID in the user access token.
 * ㅤ|The Authorization header is required and must specify user access token.
 * ㅤ|The user access token must include the **moderator:manage:suspicious_users** scope.
 * ㅤ|If you use an app access token, the user in `moderator_id` must have authorized your app with the **moderator:manage:suspicious_users** scope.
 * ㅤ|The OAuth token is not valid.
 * ㅤ|The ID in the Client-Id header must match the Client ID in the OAuth token.
 * 403 Forbidden|The user in the `moderator_id` query parameter is not one of the broadcaster's moderators.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}