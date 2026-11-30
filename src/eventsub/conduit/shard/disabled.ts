import * as Main from "../../..";

/**
 * ## [conduit.shard.disabled](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#conduitsharddisabled)
 * Sends a notification when a conduit shard that was enabled changes to any other status, for example when the shard's WebSocket session disconnects or its webhook callback fails too many notifications.

 * You also will receive it when using {@link Main.Helix.UpdateConduitShards | Update Conduit Shards} to assign a webhook to an enabled shard. In this case, the shard's status will become **webhook_callback_verification_pending**, and no further notification is sent if the callback then fails verification.

 * This event is not received for shards that weren't enabled (for example, a newly assigned webhook that fails callback verification), or for shards removed because you reduced the conduit's shard count or deleted the conduit.

 * **NOTE:** You can't create this subscription with the WebSocket transport.

 * ### Authorization
 * An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The Client ID in the token must match the `client_id` specified in the condition.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "conduit.shard.disabled";
	version: "1";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "conduit.shard.disabled", version: "1", condition, transport};
}

export interface Condition {
	/** Your application’s client id. The provided client_id must match the client ID in the application access token. */
	client_id: string;
	/** The conduit ID to receive events for. If omitted, events for all of this client’s conduits are sent. */
	conduit_id?: string;
}

/**
 * ## [conduit.shard.disabled](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#conduitsharddisabled)
 * Sends a notification when a conduit shard that was enabled changes to any other status, for example when the shard's WebSocket session disconnects or its webhook callback fails too many notifications.

 * You also will receive it when using {@link Main.Helix.UpdateConduitShards | Update Conduit Shards} to assign a webhook to an enabled shard. In this case, the shard's status will become **webhook_callback_verification_pending**, and no further notification is sent if the callback then fails verification.

 * This event is not received for shards that weren't enabled (for example, a newly assigned webhook that fails callback verification), or for shards removed because you reduced the conduit's shard count or deleted the conduit.

 * **NOTE:** You can't create this subscription with the WebSocket transport.

 * ### Authorization
 * An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The Client ID in the token must match the `client_id` specified in the condition.
 */
export interface MessageNotification {
	/** An object that identifies the message. */
	metadata: Metadata;
	/** An object that contains the message. */
	payload: Payload;
}
export function isMessageNotification(message: Main.EventSub.Message): message is MessageNotification {
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "conduit.shard.disabled" && message.metadata.subscription_version === "1";
}

export type Metadata = Main.EventSub.MetadataWithSubscription<"notification", Payload["subscription"]>;

export type Payload = Main.EventSub.Payload<Main.EventSub.PayloadSubscription<RequestBody>, PayloadEvent>;
export type PayloadSubscription = Main.EventSub.PayloadSubscription<RequestBody>;
export interface PayloadEvent {
	/** The ID of the conduit. */
	conduit_id: string;
	/** The ID of the disabled shard. */
	shard_id: string;
	/** The new status of the transport. */
	status: string;
	/** The disabled transport. */
	transport: PayloadEventTransportWebSocket | PayloadEventTransportWebHook;
}

export interface PayloadEventTransportWebSocket {
	method: "websocket";
	callback: null;
	/** WebSocket session ID. */
	session_id: string;
	/** Time that the WebSocket session connected. */
	connected_at: string;
	/** Time that the WebSocket session disconnected. */
	disconnected_at: string;
}
export interface PayloadEventTransportWebHook {
	method: "webhook";
	/** Webhook callback URL. */
	callback: string;
	session_id: null;
	connected_at: null;
	disconnected_at: null;
}