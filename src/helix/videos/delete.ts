import * as Main from "../..";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes scope `channel:manage:videos`. It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** The list of videos to delete. You can delete a maximum of 5 videos per request. If the user doesn’t have permission to delete one of the videos in the list, none of the videos are deleted. */
	id: string | string[];
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	/** The list of IDs of the videos that were deleted. */
	data: string[];
}

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "videos",
		method: "DELETE",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			id: params.id,
		},
		...params.config,
	};
}

/**
 * ## [Delete Videos](https://dev.twitch.tv/docs/api/reference/#delete-videos)
 * You may delete past broadcasts, highlights, or uploads. The user in the access token must own the videos or be an editor for the channel that owns them.

 * ### Response Codes
 * Code|Description
 * -|-
 * 200 OK|Successfully deleted the list of videos.
 * 400 Bad Request|The `id` query parameter is required.
 * ㅤ|The request exceeded the number of allowed `id` query parameters.
 * 401 Unauthorized|The caller is not authorized to delete one of the specified videos, or one of the IDs doesn't identify a video.
 * ㅤ|The Authorization header is required and must contain a user access token.
 * ㅤ|The user access token must include the **channel:manage:videos** scope.
 * ㅤ|The access token is not valid.
 * ㅤ|The ID specified in the Client-Id header does not match the client ID specified in the access token.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}