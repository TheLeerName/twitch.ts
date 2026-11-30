import * as Main from "../../..";
import { MessageFragmentCheermote, MessageFragmentEmote, MessageFragmentMention, MessageFragmentText } from "../../../eventsub/channel/chat/message";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes scopes `moderator:manage:chat_messages` or `moderator:read:chat_messages`.
	 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) that includes scopes `moderator:manage:chat_messages` or `moderator:read:chat_messages` and `user:bot` (for the user represented by the `moderator_id`) or `channel:bot` (for the user represented by the `broadcaster_id`).

	 * It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}. For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestQueryParameters {
	/** The ID of the broadcaster that owns the chat room. */
	broadcaster_id: string;
	/** The ID of the broadcaster or a user that has permission to moderate the broadcaster’s chat room. */
	moderator_id: string;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestQueryParameters;

export interface ResponseBody {
	/** Pinned messages. Empty if none pinned. */
	data: PinnedMessage[];
}

export interface PinnedMessage {
	/** The ID of the pinned chat message. */
	message_id: string;
	/** The ID of the broadcaster. */
	broadcaster_id: string;
	/** The ID of the user who sent the pinned message. */
	sender_user_id: string;
	/** The login of the user who sent the pinned message. */
	sender_user_login: string;
	/** The display name of the user who sent the pinned message. */
	sender_user_name: string;
	/** The ID of the user who pinned the message. */
	pinned_by_user_id: string;
	/** The login of the user who pinned the message. */
	pinned_by_user_login: string;
	/** The display name of the user who pinned the message. */
	pinned_by_user_name: string;
	/** The pinned message content. */
	message: {
		/** Plain text of the message. */
		text: string;
		/** Ordered list of message fragments. */
		fragments: (MessageFragmentText | MessageFragmentEmote | MessageFragmentCheermote | MessageFragmentMention)[];
	};
	/** RFC3339 timestamp of when the message was pinned. */
	starts_at: string;
	/** RFC3339 expiry timestamp. Null if pinned until stream ends. */
	ends_at: string;
	/** RFC3339 timestamp of last update. */
	updated_at: string;
}

export { MessageFragmentCheermote, MessageFragmentEmote, MessageFragmentMention, MessageFragmentText };

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "chat/pins",
		method: "GET",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
		},
		params: {
			broadcaster_id: params.broadcaster_id,
			moderator_id: params.moderator_id,
		},
		...params.config,
	};
}

/**
 * ## [Get Pinned Chat Message](https://dev.twitch.tv/docs/api/reference/#get-pinned-chat-message)
 * Gets the currently pinned message for the specified broadcaster’s chat room, including message fragments. Only one mod-pinned message can be active per channel at a time.

 * ### Response Codes
 * Code|Description
 * -|-
 * 200 OK|Successfully retrieved pinned message(s).
 * 400 Bad Request|A required query parameter is missing.
 * 401 Unauthorized|The Authorization header is required and must specify a user access token or app access token.
 * ㅤ|The ID in `moderator_id` must match the user ID in the user access token.
 * ㅤ|The user access token must include the **moderator:manage:chat_messages** or **moderator:read:chat_messages** scope.
 * ㅤ|If you use an app access token, the user in `moderator_id` must have authorized your app with the **user:bot** scope and either the **moderator:manage:chat_messages** or **moderator:read:chat_messages** scope.
 * ㅤ|If you use an app access token, the user in `broadcaster_id` must have authorized your app with the **channel:bot** scope.
 * 403 Forbidden|The user in `moderator_id` doesn't have permission to pin messages in the broadcaster's chat room.
 * 500 Internal Server Error|An unexpected error occurred.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}