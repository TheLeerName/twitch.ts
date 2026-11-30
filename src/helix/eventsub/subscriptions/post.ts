import * as Main from "../../..";
import { Subscription } from "./get";

export interface Authorization {
	/**
	 * ID of [developer app](https://dev.twitch.tv/docs/authentication/register-app/).

	 * For example: For example: `"uo6dggojyb8d6soh92zknwmi5ej1q2"`
	 */
	client_id: string;
	/**
	 * - If you use [webhooks to receive events](https://dev.twitch.tv/docs/eventsub/handling-webhook-events), the request must specify an app access token. The request will fail if you use a user access token. If the subscription type requires user authorization, the user must have granted your app (client ID) permissions to receive those events before you subscribe to them. For example, to subscribe to [channel.subscribe](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelsubscribe) events, your app must get a user access token that includes the `channel:read:subscriptions` scope, which adds the required permission to your app access token’s client ID.
	 * - If you use [WebSockets to receive events](https://dev.twitch.tv/docs/eventsub/handling-websocket-events), the request must specify a user access token. The request will fail if you use an app access token. If the subscription type requires user authorization, the token must include the required scope. However, if the subscription type doesn’t include user authorization, the token may include any scopes or no scopes.
	 * - If you use [Conduits](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) to receive events, the request must specify an app access token. The request will fail if you use a user access token.

	 * For example: `"cfabdegwdoklmawdzdo98xt2fo512y"`
	 */
	token: string;
}

export interface RequestBody {
	/** The type of subscription to create. */
	data: Main.EventSub.RequestBody;
	/** Whether notifications are batched, so that a single notification can contain multiple events. Must be **true** for {@link Main.EventSubDropEntitlementGrant | drop.entitlement.grant} subscriptions, and **false** or omitted for all other subscription types. */
	is_batching_enabled?: boolean;
}

export type RequestParameters = Main.RequestParameters & Authorization & RequestBody;

export interface ResponseBody {
	/** A list that contains the single subscription that you created. */
	data: [Subscription];
	/** **Integer**. The total number of subscriptions you’ve created. */
	total: number;
	/** **Integer**. The sum of all of your subscription costs. [Learn More](https://dev.twitch.tv/docs/eventsub/manage-subscriptions/#subscription-limits) */
	total_cost: number;
	/** **Integer**. The maximum total cost that you’re allowed to incur for all subscriptions you create. */
	max_total_cost: number;
}

export type ResponseBodyError = Main.ResponseBodyError;

export function prepareAxiosConfig(params: RequestParameters): Main.AxiosRequestConfig {
	return {
		baseURL: Main.Options.apiHelixPath,
		url: "eventsub/subscriptions",
		method: "POST",
		headers: {
			"client-id": params.client_id,
			authorization: `Bearer ${params.token}`,
			"content-type": "application/json",
		},
		data: JSON.stringify({...params.data, is_batching_enabled: params.is_batching_enabled}),
		...params.config,
	};
}

/**
 * ## [Create EventSub Subscription](https://dev.twitch.tv/docs/api/reference/#create-eventsub-subscription)
 * Creates an EventSub subscription.

 * **NOTE:** This endpoint cant be used on mock API of [Twitch CLI](https://dev.twitch.tv/docs/cli/).

 * ### Response Codes
 * Code|Meaning
 * -|-
 * 202 Accepted|Successfully accepted the subscription request.
 * 400 Bad Request|The `condition` field is required.
 * ㅤ|The user specified in the `condition` object does not exist.
 * ㅤ|The `condition` object is missing one or more required fields.
 * ㅤ|The combination of values in the `version` and `type` fields is not valid.
 * ㅤ|The length of the string in the `secret` field is not valid.
 * ㅤ|The URL in the transport's `callback` field is not valid. The URL must use the HTTPS protocol and the 443 port number.
 * ㅤ|The value specified in the `method` field is not valid.
 * ㅤ|The `callback` field is required if you specify the webhook transport method.
 * ㅤ|The `session_id` field is required if you specify the WebSocket transport method.
 * ㅤ|The combination of subscription type and version is not valid.
 * ㅤ|The `conduit_id` field is required if you specify the Conduit transport method.
 * ㅤ|Do not specify the `session_id` field if you specify the webhook transport method.
 * ㅤ|Do not specify the `callback` or `secret` fields if you specify the WebSocket transport method.
 * ㅤ|Do not specify the `callback`, `secret`, or `session_id` fields if you specify the Conduit transport method.
 * ㅤ|The subscription type and version combination is deprecated.
 * ㅤ|The `is_batching_enabled` field must be **true** for {@link Main.EventSub.DropEntitlementGrant | drop.entitlement.grant} subscriptions and **false** or omitted for all other subscription types.
 * ㅤ|The request must use an app access token if the transport method is `webhook` or `conduit`.
 * ㅤ|The request must use a user access token if the transport method is `websocket`.
 * ㅤ|The WebSocket session doesn't exist or has already disconnected.
 * ㅤ|The WebSocket session already has subscriptions that a different user created.
 * 401 Unauthorized|The Authorization header is required and must contain a user access token or an app access token.
 * ㅤ|The access token is not valid.
 * ㅤ|The ID in the Client-Id header must match the client ID in the access token.
 * 403 Forbidden|The user access token doesn't meet the subscription type's authorization requirements, such as the required scope.
 * ㅤ|If you use an app access token, the user specified in the `condition` object must have authorized your app with the scope that the subscription type requires.
 * 404 Not Found|The conduit specified in the `conduit_id` field was not found.
 * ㅤ|The conduit's owner must match the client ID in the access token.
 * 409 Conflict|A subscription with the same `type` and `condition` values and the same callback URL, WebSocket session, or conduit already exists and is enabled or pending verification. The `message` field in the error response contains the existing subscription's ID.
 * 410 Gone|The subscription type and version combination has been removed and can no longer be subscribed to.
 * 429 Too Many Requests|The request exceeds the limit of 3 enabled or pending subscriptions with the same combination of `type` and `condition` values.
 * ㅤ|The subscription would exceed your `max_total_cost` or the maximum number of subscriptions that you may create.
 * ㅤ|The subscription would exceed the maximum of 3 WebSocket connections with enabled subscriptions.
 * ㅤ|The WebSocket connection already has the maximum of 300 subscriptions.
 * ㅤ|The subscription would exceed the WebSocket `max_total_cost` of **10**.
 */
export async function axiosRequest(params: RequestParameters): Promise<Main.Response<ResponseBody, ResponseBodyError>> {
	return Main.axiosRequest(prepareAxiosConfig(params));
}