import * as Main from "../../../..";
import type { ConduitShard, Transport } from "./get";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). It must belong to [developer app](https://dev.twitch.tv/docs/authentication/register-app/) specified in {@link client_id}.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestBody {
	/** Conduit ID. */
	conduit_id: string;
	/** List of shards to update. */
	shards: {
		/** Shard ID. */
		id: string;
		/** The transport details that you want Twitch to use when sending you notifications. */
		transport: {
			/** 
			 * The transport method. Possible values are: 
			 * - `webhook`
			 * - `websocket`
			 */
			method?: "webhook" | "websocket";
			/** 
			 * The callback URL where the notifications are sent. The URL must use the HTTPS protocol and port 443. See Processing an event. Specify this field only if method is set to webhook.
			 * 
			 * **NOTE:** Redirects are not followed.
			 */
			callback?: string;
			/** The secret used to verify the signature. The secret must be an ASCII string that’s a minimum of 10 characters long and a maximum of 100 characters long. For information about how the secret is used, see Verifying the event message. Specify this field only if method is set to webhook. */
			secret?: string;
			/** An ID that identifies the WebSocket to send notifications to. When you connect to EventSub using WebSockets, the server returns the ID in the Welcome message. Specify this field only if method is set to websocket. */
			session_id?: string;
		};
	}[];
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestBody;

export interface ResponseBody {
	/** List of successful shard updates. */
	data: ConduitShard[];
	/** List of unsuccessful updates. */
	errors: {
		/** Shard ID. */
		id: string;
		/**
		 * The error that occurred while updating the shard. Possible errors: 
		 * - The length of the string in the secret field is not valid.
		 * - The URL in the transport's callback field is not valid. The URL must use the HTTPS protocol and the 443 port number.
		 * - The value specified in the method field is not valid.
		 * - The callback field is required if you specify the webhook transport method.
		 * - The session_id field is required if you specify the WebSocket transport method.
		 * - The websocket session is not connected.
		 * - The shard id is outside of the conduit's range.
		 */
		message: string;
		/** Error codes used to represent a specific error condition while attempting to update shards. */
		code: string;
	}[];
}

export { ConduitShard, Transport };

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "eventsub/conduits/shards",
		method: "PATCH",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
			"content-type": "application/json",
		},
		data: JSON.stringify({
			conduit_id: params.conduit_id,
			shards: params.shards
		}),
		...params.config,
	};
}

/**
 * ## [Update Conduit Shards](https://dev.twitch.tv/docs/api/reference/#update-conduit-shards)
 * Updates shard(s) for a [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/). You can update up to 100 shards in a single request.

 * **NOTE:** Shard IDs are indexed starting at 0, so a conduit with a `shard_count` of 5 will have shards with IDs 0 through 4.

 * ### Response Codes
 * Code|Meaning
 * -|-
 * 202 Accepted|Successfully updated shards.
 * 400 Bad Request|The `conduit_id` query parameter is required.
 * 401 Unauthenticated|Authorization header requires using an App Access Token for this request.
 * 404 Not Found|The specified `conduit_id` does not exist.
 * ㅤ|Conduit's owner must match the Client ID in the access token.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}