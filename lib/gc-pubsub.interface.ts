import {
  ClientConfig,
  CreateSubscriptionOptions,
  PublishOptions,
  SubscriberOptions,
} from '@google-cloud/pubsub';
import { Deserializer, Serializer } from '@nestjs/microservices';
import { IGCPubSubParser } from './gc-pubsub.parser';

export interface GCPubSubClientOptions {
  client: ClientConfig;
  topic: string;
  replyTopic: string;
  replySubscription: string;
  noAck?: boolean;
  init?: boolean;
  checkExistence?: boolean;
  publisher?: PublishOptions;
  subscriber?: SubscriberOptions;
  serializer?: Serializer;
  deserializer?: Deserializer;
  createSubscriptionOptions?: CreateSubscriptionOptions;
  autoResume?: boolean;
  clientIdFilter?: boolean;
  appendClientIdToSubscription?: boolean;
  autoDeleteSubscriptionOnShutdown?: boolean;
  appendClientIdToReplyTopic?: boolean;
  autoDeleteReplyTopicOnShutdown?: boolean;
  parser?: IGCPubSubParser;
}

export interface GCPubSubServerOptions {
  client: ClientConfig;
  topic: string;
  subscription: string;
  noAck?: boolean;
  init?: boolean;
  checkExistence?: boolean;
  publisher?: PublishOptions;
  subscriber?: SubscriberOptions;
  serializer?: Serializer;
  deserializer?: Deserializer;
  createSubscriptionOptions?: CreateSubscriptionOptions;
  autoResume?: boolean;
  ackAfterResponse?: boolean;
  parser?: IGCPubSubParser;
}
