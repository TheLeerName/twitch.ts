import * as Main from "../../..";
import { MessageFragment } from "../../channel/chat/message";
import { TextBoundary } from "./hold";

/**
 * ## [automod.message.update V2](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#automodmessageupdate-v2)
 * Sends a notification when the broadcaster or a moderator approves or denies a message that AutoMod held for review. No notification is sent when a held message expires. A message can still be denied after it expires, and that sends a notification with `status` set to **denied**. Messages that match any of the channel's private blocked terms or blocked links don't trigger a notification, even if they also match public ones.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `moderator:manage:automod` scope. The User ID associated with the token must match the `moderator_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `moderator:manage:automod` scope for the user represented by the `moderator_user_id` event condition.
 */
export interface RequestBody extends Main.EventSub._RequestBody {
	type: "automod.message.update";
	version: "2";
	condition: Condition;
	transport: Main.EventSub.Transport;
}
export function RequestBody(condition: Condition, transport: Main.EventSub.Transport): RequestBody {
	return {type: "automod.message.update", version: "2", condition, transport};
}

export interface Condition {
	/** User ID of the broadcaster (channel). */
	broadcaster_user_id: string;
	/** User ID of the moderator. */
	moderator_user_id: string;
}

/**
 * ## [automod.message.update V2](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#automodmessageupdate-v2)
 * Sends a notification when the broadcaster or a moderator approves or denies a message that AutoMod held for review. No notification is sent when a held message expires. A message can still be denied after it expires, and that sends a notification with `status` set to **denied**. Messages that match any of the channel's private blocked terms or blocked links don't trigger a notification, even if they also match public ones.

 * ### Authorization
 * Requires one of the following:
 * - An [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `moderator:manage:automod` scope. The User ID associated with the token must match the `moderator_user_id` in the event's condition.
 * - An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The application, through prior authorization, must have been granted the `moderator:manage:automod` scope for the user represented by the `moderator_user_id` event condition.
 */
export interface MessageNotification {
	/** An object that identifies the message. */
	metadata: Metadata;
	/** An object that contains the message. */
	payload: Payload;
}
export function isMessageNotification(message: Main.EventSub.Message): message is MessageNotification {
	return Main.EventSub.isMessageNotification(message) && message.metadata.subscription_type === "automod.message.update" && message.metadata.subscription_version === "2";
}

export type Metadata = Main.EventSub.MetadataWithSubscription<"notification", Payload["subscription"]>;

export type Payload = Main.EventSub.Payload<Main.EventSub.PayloadSubscription<RequestBody>, PayloadEvent>;
export type PayloadSubscription = Main.EventSub.PayloadSubscription<RequestBody>;
export type PayloadEvent = PayloadEventAutomod | PayloadEventBlockedTermOrLink | PayloadEventUnknown;
/** Used only for extending by interfaces. */
export interface _PayloadEvent {
	/** The ID of the broadcaster specified in the request. */
	broadcaster_user_id: string;
	/** The login of the broadcaster specified in the request. */
	broadcaster_user_login: string;
	/** The user name of the broadcaster specified in the request. */
	broadcaster_user_name: string;
	/** The message sender’s user ID. */
	user_id: string;
	/** The message sender’s login name. */
	user_login: string;
	/** The message sender’s display name. */
	user_name: string;
	/** The ID of the moderator. */
	moderator_user_id: string;
	/** TThe moderator’s user name. */
	moderator_user_name: string;
	/** The login of the moderator. */
	moderator_user_login: string;
	/** The ID of the message that was flagged by automod. */
	message_id: string;
	/** The body of the message. */
	message: {
		/** The contents of the message caught by automod. */
		text: string;
		/** Metadata surrounding the potential inappropriate fragments of the message. */
		fragments: MessageFragment[];
	};
	/** The message’s status. */
	status: "approved" | "denied" | "expired";
	/** The timestamp of when automod saved the message. */
	held_at: string;
	/** The reason why the message was caught. `unknown` - AutoMod held the message for a reason that isn't listed here. */
	reason: string;
}
export interface PayloadEventAutomod extends _PayloadEvent {
	reason: "automod";
	/** If the message was caught by automod, this will be populated. */
	automod: {
		/** The category of the caught message. */
		category: string;
		/** **Integer**. The level of severity, from 1 to 4, where 1 is the most severe. AutoMod holds a message when its level is at or below the channel's AutoMod level for that category. Is 0 if AutoMod couldn't determine the category. */
		level: 1 | 2 | 3 | 4;
		/** The bounds of the text that caused the message to be caught. */
		boundaries: TextBoundary[];
	};
}
export interface PayloadEventBlockedTermOrLink extends _PayloadEvent {
	reason: "blocked_term" | "blocked_link";
	/** If the message was caught due to a blocked term or a blocked link, this will be populated. */
	blocked_term: {
		/** The list of blocked terms found in the message. */
		terms_found: {
			/** The id of the blocked term found. */
			term_id: string;
			/** The bounds of the text that caused the message to be caught. */
			boundary: TextBoundary;
			/** The id of the broadcaster that owns the blocked term. */
			owner_broadcaster_user_id: string;
			/** The login of the broadcaster that owns the blocked term. */
			owner_broadcaster_user_login: string;
			/** The username of the broadcaster that owns the blocked term. */
			owner_broadcaster_user_name: string;
		}[];
	};
}
export interface PayloadEventUnknown extends _PayloadEvent {
	/** AutoMod held the message for a reason that isn't listed here. */
	reason: "unknown";
}