import * as Main from "../../..";

/**
 * ## [channel.warning.acknowledge](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelwarningacknowledge)
 * Sends a notification when a user acknowledges a warning they received in the broadcaster's chat. The notification identifies the broadcaster and the user. It doesn't include the warning's reason, the chat rules cited, or the moderator who issued it; to get those, subscribe to {@link Main.EventSub.ChannelWarningSend | channel.warning.send}.

 * **NOTE:** Only the warned user can acknowledge a warning, and only their acknowledgement sends this notification. If the user is warned again before acknowledging, the new warning replaces the old one, so you receive a single channel.warning.acknowledge notification even though you received a {@link Main.EventSub.ChannelWarningSend | channel.warning.send} notification for each warning.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `moderator:read:warnings` or `moderator:manage:warnings` scope. The User ID associated with the token must match the `moderator_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `moderator:read:warnings` or `moderator:manage:warnings` scope for the user represented by the `moderator_user_id` event condition.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "channel.warning.acknowledge";
	version: "1";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "channel.warning.acknowledge", version: "1", condition, transport};
}

export interface Condition {
	/** The User ID of the broadcaster. */
	broadcaster_user_id: string;
	/** The User ID of the moderator. */
	moderator_user_id: string;
}

/**
 * ## [channel.warning.acknowledge](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelwarningacknowledge)
 * Sends a notification when a user acknowledges a warning they received in the broadcaster's chat. The notification identifies the broadcaster and the user. It doesn't include the warning's reason, the chat rules cited, or the moderator who issued it; to get those, subscribe to {@link Main.EventSub.ChannelWarningSend | channel.warning.send}.

 * **NOTE:** Only the warned user can acknowledge a warning, and only their acknowledgement sends this notification. If the user is warned again before acknowledging, the new warning replaces the old one, so you receive a single channel.warning.acknowledge notification even though you received a {@link Main.EventSub.ChannelWarningSend | channel.warning.send} notification for each warning.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `moderator:read:warnings` or `moderator:manage:warnings` scope. The User ID associated with the token must match the `moderator_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `moderator:read:warnings` or `moderator:manage:warnings` scope for the user represented by the `moderator_user_id` event condition.
 */
export interface MessageNotification {
	/** An object that identifies the message. */
	metadata: Metadata;
	/** An object that contains the message. */
	payload: Payload;
}
export function isMessageNotification(message: Main.EventSub.Message): message is MessageNotification {
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "channel.warning.acknowledge" && message.metadata.subscription_version === "1";
}

export type Metadata = Main.EventSub.MetadataWithSubscription<"notification", Payload["subscription"]>;

export type Payload = Main.EventSub.Payload<Main.EventSub.PayloadSubscription<RequestBody>, PayloadEvent>;
export type PayloadSubscription = Main.EventSub.PayloadSubscription<RequestBody>;
export interface PayloadEvent {
	/** The user ID of the broadcaster. */
	broadcaster_user_id: string;
	/** The login of the broadcaster. */
	broadcaster_user_login: string;
	/** The user name of the broadcaster. */
	broadcaster_user_name: string;
	/** The ID of the user that has acknowledged their warning. */
	user_id: string;
	/** The login of the user that has acknowledged their warning. */
	user_login: string;
	/** The user name of the user that has acknowledged their warning. */
	user_name: string;
}