import * as Main from "../../..";

/**
 * ## [channel.ad_break.begin](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelad_breakbegin)
 * Sends a notification when a user runs a midroll commercial break, either manually or automatically via ads manager.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `channel:read:ads` scope. The User ID associated with the token must match the `broadcaster_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `channel:read:ads` scope for the user represented by the `broadcaster_user_id` event condition.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "channel.ad_break.begin";
	version: "1";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "channel.ad_break.begin", version: "1", condition, transport};
}

export interface Condition {
	/** The ID of the broadcaster that you want to get Channel Ad Break begin notifications for. */
	broadcaster_user_id: string;
}

/**
 * ## [channel.ad_break.begin](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelad_breakbegin)
 * Sends a notification when a user runs a midroll commercial break, either manually or automatically via ads manager.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `channel:read:ads` scope. The User ID associated with the token must match the `broadcaster_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `channel:read:ads` scope for the user represented by the `broadcaster_user_id` event condition.
 */
export interface MessageNotification {
	/** An object that identifies the message. */
	metadata: Metadata;
	/** An object that contains the message. */
	payload: Payload;
}
export function isMessageNotification(message: Main.EventSub.Message): message is MessageNotification {
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "channel.ad_break.begin" && message.metadata.subscription_version === "1";
}

export type Metadata = Main.EventSub.MetadataWithSubscription<"notification", Payload["subscription"]>;

export type Payload = Main.EventSub.Payload<Main.EventSub.PayloadSubscription<RequestBody>, PayloadEvent>;
export type PayloadSubscription = Main.EventSub.PayloadSubscription<RequestBody>;
export interface PayloadEvent {
	/** **Integer**. The length of the ad break, in seconds. This can differ from the length that was requested; for example, Twitch shortens a request that's longer than the maximum allowed for the channel. */
	duration_seconds: number;
	/** The UTC timestamp of when the ad break began, in RFC3339 format. Note that there is potential delay between this event, when the streamer requested the ad break, and when the viewers will see ads. */
	started_at: string;
	/** Indicates if the ad was automatically scheduled via Ads Manager */
	is_automatic: boolean;
	/** The broadcaster’s user ID for the channel the ad was run on. */
	broadcaster_user_id: string;
	/** The broadcaster’s user login for the channel the ad was run on. */
	broadcaster_user_login: string;
	/** The broadcaster’s user display name for the channel the ad was run on. */
	broadcaster_user_name: string;
	/** The ID of the user that requested the ad. For automatic ads, this is the ID of the broadcaster. If the ad break was synchronized from another channel during a co-streamed event, this is the ID of the channel that ran the original ad break, and `is_automatic` reflects that ad break. */
	requester_user_id: string;
	/** The login of the user that requested the ad. */
	requester_user_login: string;
	/** The display name of the user that requested the ad. */
	requester_user_name: string;
}