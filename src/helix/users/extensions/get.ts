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
	/**
	 * The ID of the broadcaster whose active extensions you want to get.

	 * This parameter is required if you specify an app access token and is optional if you specify a user access token. If you specify a user access token and don’t specify this parameter, the API uses the user ID from the access token.
	 */
	user_id?: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	/** The active extensions that the broadcaster has installed. */
	data: {
		/** A dictionary that contains the data for a panel extension. The dictionary’s key is a sequential number beginning with 1. The following fields contain the panel’s data for each key. */
		panel: Record<string, ExtensionType>;
		/** A dictionary that contains the data for a video-overlay extension. The dictionary’s key is a sequential number beginning with 1. The following fields contain the overlay’s data for each key. */
		overlay: Record<string, ExtensionType>;
		/** A dictionary that contains the data for a video-component extension. The dictionary’s key is a sequential number beginning with 1. The following fields contain the component’s data for each key. */
		component: Record<string, ComponentExtensionType>;
	};
}

export type ExtensionType = {
	/** A Boolean value that determines the extension's activation state. If **false**, the user has not configured this panel extension, and the object contains only this field. */
	active: false;
} | {
	/** A Boolean value that determines the extension's activation state. If **false**, the user has not configured this panel extension, and the object contains only this field. */
	active: true;
	/** An ID that identifies the extension. */
	id: string;
	/** The extension’s version. */
	version: string;
	/** The extension’s name. */
	name: string;
};

export type ComponentExtensionType = {
	/** A Boolean value that determines the extension's activation state. If **false**, the user has not configured this component extension, and the object contains only this field. */
	active: false;
} | {
	/** A Boolean value that determines the extension's activation state. If **false**, the user has not configured this component extension, and the object contains only this field. */
	active: true;
	/** An ID that identifies the extension. */
	id: string;
	/** The extension’s version. */
	version: string;
	/** The extension’s name. */
	name: string;
	/** **Integer**. The x-coordinate where the extension is placed. */
	x: number;
	/** **Integer**. The y-coordinate where the extension is placed. */
	y: number;
};

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "users/extensions",
		method: "GET",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			user_id: params.user_id,
		},
		...params.config,
	};
}

/**
 * ## [Get User Active Extensions](https://dev.twitch.tv/docs/api/reference/#get-user-active-extensions)
 * Gets the active extensions that the broadcaster has installed for each configuration.

 * **NOTE:** An active extension version that isn't released (for example, one in Hosted Test) is included only if you specify a user access token and that user is on the version's Testing Account Allowlist. The account that created the version is on the allowlist automatically, and no scope is required. If the version isn't included, its slot contains only the `active` field, set to **false**.

 * ### Response Codes
 * Code|Description
 * -|-
 * 200 OK|Successfully retrieved the user's active extensions.
 * 400 Bad Request|The `user_id` query parameter is required if you specify an app access token.
 * 401 Unauthorized|The Authorization header is required and must contain an app access token or user access token.
 * ㅤ|The access token is not valid.
 * ㅤ|The ID specified in the Client-Id header does not match the client ID specified in the access token.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}