export const CASE_STUDY_DETAILS = {
  'insighta-labs': {
    category: 'Full-stack product / Backend engineering',
    summary: 'A profile intelligence platform with a unified authentication model for web and CLI clients.',
    sections: [
      {
        heading: 'The engineering challenge',
        body: 'Support multiple client interfaces while keeping authentication and authorization behaviour consistent across the platform.',
      },
      {
        heading: 'What I built',
        points: [
          'GitHub OAuth authentication using PKCE.',
          'Role-based authorization and a unified authentication model.',
          'Backend APIs serving both web and CLI clients.',
          'Deterministic natural-language search capabilities.',
        ],
      },
      {
        heading: 'Engineering focus',
        points: ['OAuth 2.0 and PKCE', 'JWT authentication', 'Role-based access control', 'REST API design'],
      },
    ],
  },
  'background-job-scheduler': {
    category: 'Backend infrastructure / Distributed processing',
    summary: 'A Redis-backed job scheduler designed for dependable asynchronous task execution.',
    sections: [
      {
        heading: 'The engineering challenge',
        body: 'Provide reliable asynchronous processing with delayed execution, prioritisation and controlled recovery when jobs fail.',
      },
      {
        heading: 'What I built',
        points: [
          'Delayed job execution and priority queues.',
          'Automatic retry handling with exponential backoff and jitter.',
          'Persistent job state management using Redis.',
          'A NestJS service with a supporting React interface.',
        ],
      },
      {
        heading: 'Engineering focus',
        points: ['Redis', 'Background jobs', 'Priority queues', 'Retry strategy', 'Exponential backoff', 'Distributed systems'],
      },
    ],
  },
  'qpass-backend': {
    category: 'Backend engineering / Event platform',
    summary: 'A backend for event registration, ticketing, QR-based attendance verification and event analytics.',
    sections: [
      {
        heading: 'The engineering challenge',
        body: 'Support event and attendee workflows while combining secure access control, real-time communication and coordinated operations.',
      },
      {
        heading: 'What I built',
        points: [
          'JWT authentication, Google OAuth and role-based access control.',
          'Redis-backed real-time communication and distributed locking.',
          'Bulk attendee imports and reporting capabilities.',
          'APIs supporting event registration, ticketing and QR-based attendance verification.',
        ],
      },
      {
        heading: 'Engineering focus',
        points: ['RESTful APIs', 'OAuth 2.0', 'Redis distributed locking', 'Socket.IO', 'Unit and integration testing'],
      },
    ],
  },
  'retry-engine': {
    category: 'Backend infrastructure / Node.js library',
    summary: 'A Node.js library for resilient outbound API communication and request lifecycle management.',
    sections: [
      {
        heading: 'The engineering challenge',
        body: 'Make outbound API requests more resilient through configurable retry behaviour and protection against repeated failures.',
      },
      {
        heading: 'What I built',
        points: [
          'Configurable retry strategies with jittered exponential backoff.',
          'Circuit breaker protection and timeout cancellation.',
          'Persistent request lifecycle tracking using SQLite.',
          'Worker locking for coordinated request processing.',
        ],
      },
      {
        heading: 'Engineering focus',
        points: ['Circuit breakers', 'Retry strategy', 'Exponential backoff', 'Jitter', 'Worker locking', 'SQLite'],
      },
    ],
  },
};
