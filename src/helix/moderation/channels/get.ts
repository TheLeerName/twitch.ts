import * as Main from "../../..";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) or [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) that includes scope `user:read:moderated_channels`. It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** A user’s ID. Returns the list of channels that this user has moderator privileges in. This ID must match the user ID in the user OAuth token */
	user_id: string;
	/** The cursor used to get the next page of results. The Pagination object in the response contains the cursor’s value. */
	after?: string;
	/**
	 * **Integer**. The maximum number of items to return per page in the response.

	 * Minimum page size is 1 item per page and the maximum is 100. The default is 20.
	 */
	first?: number;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	/** The list of channels that the user has moderator privileges in. */
	data: ModeratedChannel[];
	/** Contains the information used to page through the list of results. The object is empty if there are no more pages left to page through. */
	pagination?: {
		/** The cursor used to get the next page of results. Use the cursor to set the request’s after query parameter. */
		cursor?: string;
	};
}

export interface ModeratedChannel {
	/** An ID that uniquely identifies the channel this user can moderate. */
	broadcaster_id: string;
	/** The channel’s login name. */
	broadcaster_login: string;
	/** The channels’ display name. */
	broadcaster_name: string;
}

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "moderation/channels",
		method: "GET",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			user_id: params.user_id,
			after: params.after,
			first: params.first,
		},
		...params.config,
	};
}

/**
 * ## [Get Moderated Channels](https://dev.twitch.tv/docs/api/reference/#get-moderated-channels)
 * Gets a list of channels that the specified user has moderator privileges in.

 * ### Response Codes
 * Code|Decription
 * -|-
 * 200 OK|Successfully retrieved the list of moderated channels.
 * 400 Bad Request|The `user_id` query parameter is required.
 * ㅤ|The `first` query parameter is outside the allowed range of values.
 * ㅤ|The cursor specified in the `after` query parameter is not valid.
 * 401 Unauthorized|The ID in `user_id` must match the user ID in the user access token.
 * ㅤ|The Authorization header must contain a user access token.
 * ㅤ|The user access token must include the **user:read:moderated_channels** scope.
 * ㅤ|If you use an app access token, the user in `user_id` must have authorized your app with the **user:read:moderated_channels** scope.
 * ㅤ|The access token is not valid.
 * ㅤ|The client ID specified in the Client-Id header does not match the client ID specified in the access token.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}