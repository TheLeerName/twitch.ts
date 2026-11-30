import * as Main from "../../..";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes scope `user:read:blocked_users` or `user:manage:blocked_users`. It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** The ID of the broadcaster whose list of blocked users you want to get. */
	broadcaster_id: string;
	/**
	 * A list of user IDs used to filter the results. You may specify a maximum of 100 IDs.

	 * The returned list includes only those users that the broadcaster has blocked. If you specify this parameter, the `first` and `after` query parameters are ignored, the response's `pagination` object is empty, and the list is in no particular order.
	 */
	user_id?: string | string[];
	/** **Integer**. The maximum number of items to return per page in the response. The minimum page size is 1 item per page and the maximum is 100. The default is 20. */
	first?: number;
	/** The cursor used to get the next page of results. The **Pagination** object in the response contains the cursor’s value. [Read More](https://dev.twitch.tv/docs/api/guide#pagination) */
	after?: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	/** The list of blocked users. The list is in descending order by when the user was blocked. */
	data: BlockedUser[];
	/** Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. [Read more](https://dev.twitch.tv/docs/api/guide#pagination). */
	pagination?: {
		/** The cursor used to get the next page of results. Use the cursor to set the request’s `after` query parameter. */
		cursor?: string;
	};
}

export interface BlockedUser {
	/** An ID that identifies the blocked user. */
	user_id: string;
	/** The blocked user’s login name. */
	user_login: string;
	/** The blocked user’s display name. */
	display_name: string;
}

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "users/blocks",
		method: "GET",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			broadcaster_id: params.broadcaster_id,
			first: params.first,
			after: params.after,
		},
		...params.config,
	};
}

/**
 * ## [Get User Block List](https://dev.twitch.tv/docs/api/reference/#get-user-block-list)
 * Gets the list of users that the broadcaster has blocked. [Read More](https://help.twitch.tv/s/article/how-to-manage-harassment-in-chat?language=en_US#BlockWhispersandMessagesfromStrangers)

 * ### Response Codes
 * Code|Description
 * -|-
 * 200 OK|Successfully retrieved the broadcaster's list of blocked users.
 * 400 Bad Request|The `broadcaster_id` query parameter is required.
 * ㅤ|The request exceeds the maximum number of `user_id` query parameters that you may specify.
 * ㅤ|The cursor specified in the `after` query parameter is not valid.
 * 401 Unauthorized|The ID in `broadcaster_id` must match the user ID found in the request's access token.
 * ㅤ|The Authorization header is required and must contain a user access token.
 * ㅤ|The user access token must include the **user:read:blocked_users** or **user:manage:blocked_users** scope.
 * ㅤ|The access token is not valid.
 * ㅤ|The ID specified in the Client-Id header does not match the client ID specified in the access token.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}