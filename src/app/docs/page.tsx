import type { Metadata } from "next";
import DocsSidebar from "@/components/DocsSidebar";

export const metadata: Metadata = {
  title: "Documentation — ForgeJS",
  description:
    "Complete guide to building full-stack applications with ForgeJS. Learn installation, database setup, authentication, controllers, models, UI components, and more.",
};

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[0.85em] font-mono text-slate-800">
      {children}
    </code>
  );
}

function CodeBlock({ children, title }: { children: string; title?: string }) {
  return (
    <div className="rounded-lg border border-slate-200 overflow-hidden my-5">
      {title && (
        <div className="border-b border-slate-200 bg-slate-50 px-4 py-2">
          <span className="text-xs font-medium text-slate-500">{title}</span>
        </div>
      )}
      <pre className="overflow-x-auto bg-code-bg p-4">
        <code className="text-sm leading-relaxed text-code-text">{children}</code>
      </pre>
    </div>
  );
}

function Callout({ children, type = "info" }: { children: React.ReactNode; type?: "info" | "warning" | "tip" }) {
  const styles = {
    info: "border-blue-200 bg-blue-50 text-blue-800",
    warning: "border-amber-200 bg-amber-50 text-amber-800",
    tip: "border-green-200 bg-green-50 text-green-800",
  };
  const labels = { info: "Note", warning: "Warning", tip: "Tip" };

  return (
    <div className={`rounded-lg border px-4 py-3 my-5 text-sm ${styles[type]}`}>
      <span className="font-semibold">{labels[type]}:</span> {children}
    </div>
  );
}

export default function DocsPage() {
  return (
    <div className="flex min-h-screen">
      <DocsSidebar />

      <div className="flex-1 min-w-0">
        <div className="mx-auto max-w-3xl px-6 py-12 lg:px-10">
          {/* Introduction */}
          <section id="introduction" className="mb-20">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Documentation
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              ForgeJS is an opinionated full-stack framework that scaffolds a
              production-ready application with a Fastify API backend and a
              React + Vite + Tailwind CSS frontend — all in a single npm
              workspace.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Instead of spending hours wiring up authentication, database
              connections, security headers, and UI scaffolding, ForgeJS gives
              you a working foundation from the first command. You choose your
              database and auth strategy, and the CLI builds the rest.
            </p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">
              What you get out of the box
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc list-inside">
              <li>Fastify server with schema validation and OpenAPI docs</li>
              <li>React frontend with Vite and Tailwind CSS</li>
              <li>Session or JWT authentication with RBAC</li>
              <li>Database support for PostgreSQL, MySQL, SQLite, or MongoDB</li>
              <li>43 mobile-responsive UI components</li>
              <li>Background job queues with BullMQ</li>
              <li>Event-driven architecture with listeners</li>
              <li>Prometheus metrics and OpenTelemetry tracing</li>
              <li>Security hardening with Helmet, rate limiting, and CORS</li>
              <li>Docker configuration and CI/CD workflows</li>
            </ul>
          </section>

          {/* Installation */}
          <section id="installation" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              Installation
            </h2>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Prerequisites</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc list-inside">
              <li><Code>Node.js</Code> version 18 or higher</li>
              <li><Code>npm</Code> version 8 or higher</li>
              <li>A database server if using PostgreSQL or MySQL (SQLite needs no server)</li>
            </ul>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Create a new project</h3>
            <p className="mt-3 text-sm text-slate-600">
              Use <Code>npx</Code> to run the ForgeJS CLI without installing it globally:
            </p>
            <CodeBlock title="Terminal">{`npx @sahan_chamod/forgejs new my-app`}</CodeBlock>
            <p className="mt-3 text-sm text-slate-600">
              The CLI will prompt you to choose a database and authentication strategy.
              You can also pass them as flags to skip the prompts:
            </p>
            <CodeBlock title="Terminal">{`npx @sahan_chamod/forgejs new my-app --db postgres --auth jwt`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Available options</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700 border-b border-slate-200">Flag</th>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700 border-b border-slate-200">Values</th>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700 border-b border-slate-200">Description</th>
                  </tr>
                </thead>
                <tbody className="text-slate-600">
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5"><Code>--db</Code></td>
                    <td className="px-4 py-2.5"><Code>postgres</Code> <Code>mysql</Code> <Code>sqlite</Code> <Code>mongodb</Code> <Code>none</Code></td>
                    <td className="px-4 py-2.5">Database driver</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5"><Code>--auth</Code></td>
                    <td className="px-4 py-2.5"><Code>none</Code> <Code>session</Code> <Code>jwt</Code></td>
                    <td className="px-4 py-2.5">Authentication strategy</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5"><Code>--no-install</Code></td>
                    <td className="px-4 py-2.5">—</td>
                    <td className="px-4 py-2.5">Skip automatic npm install</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Install dependencies</h3>
            <p className="mt-3 text-sm text-slate-600">
              If you used <Code>--no-install</Code>, or need to install again:
            </p>
            <CodeBlock title="Terminal">{`cd my-app
npm install`}</CodeBlock>
          </section>

          {/* Project Structure */}
          <section id="project-structure" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              Project Structure
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              A ForgeJS project is an npm workspace with two apps under the
              root. Here is the layout after scaffolding:
            </p>
            <CodeBlock title="Project tree">{`my-app/
├── apps/
│   ├── api/                    # Fastify backend
│   │   ├── src/
│   │   │   └── app/
│   │   │       ├── Http/
│   │   │       │   └── Controllers/   # Request handlers
│   │   │       ├── Middleware/         # Custom middleware
│   │   │       ├── Models/            # Database models
│   │   │       ├── Services/          # Business logic
│   │   │       ├── Events/            # Event definitions
│   │   │       ├── Listeners/         # Event handlers
│   │   │       ├── Jobs/              # Background jobs
│   │   │       └── Policies/          # Authorization policies
│   │   ├── routes/                    # Route definitions
│   │   ├── database/
│   │   │   ├── migrations/            # Database migrations
│   │   │   └── seeders/               # Seed data
│   │   ├── config/                    # App configuration
│   │   ├── storage/                   # File storage
│   │   └── tests/
│   │       └── Feature/               # Feature tests
│   │
│   └── web/                    # React frontend
│       ├── src/
│       │   ├── components/
│       │   │   └── ui/                # UI components
│       │   ├── pages/                 # Page components
│       │   ├── layouts/               # Layout wrappers
│       │   └── main.tsx               # App entry point
│       └── index.html
│
├── .github/                    # CI, CodeQL, Dependabot
├── docker-compose.yml
├── package.json                # Workspace root
└── .env                        # Environment variables`}</CodeBlock>

            <Callout type="tip">
              The <Code>apps/api</Code> folder follows a convention similar to
              Laravel or NestJS — controllers handle requests, services contain
              business logic, and models manage data access.
            </Callout>
          </section>

          {/* Running the App */}
          <section id="running-the-app" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              Running the App
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              ForgeJS includes a <Code>dev</Code> command that starts both the
              API server and the web frontend simultaneously with color-coded
              logs:
            </p>
            <CodeBlock title="Terminal">{`forgejs dev`}</CodeBlock>
            <p className="mt-3 text-sm text-slate-600">This starts:</p>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600 list-disc list-inside">
              <li>API server at <Code>http://localhost:4000</Code></li>
              <li>Web app at <Code>http://localhost:5173</Code></li>
              <li>OpenAPI docs at <Code>http://localhost:4000/docs</Code> (dev mode only)</li>
            </ul>
            <Callout>
              The web app proxies <Code>/api/*</Code> requests to the Fastify
              server, so you can call your API from the frontend without
              configuring CORS in development.
            </Callout>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Project info</h3>
            <p className="mt-3 text-sm text-slate-600">
              To see your project&apos;s current configuration at a glance:
            </p>
            <CodeBlock title="Terminal">{`forgejs info`}</CodeBlock>
            <p className="mt-3 text-sm text-slate-600">
              This prints the database driver, auth strategy, and other settings
              read from your project config.
            </p>
          </section>

          {/* Database */}
          <section id="database" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              Database
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              ForgeJS supports both SQL databases (PostgreSQL, MySQL, SQLite)
              through <strong>Knex</strong> and NoSQL (MongoDB) through{" "}
              <strong>Mongoose</strong>. The database is chosen at project
              creation time and determines which model templates the CLI
              generates.
            </p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Configuration</h3>
            <p className="mt-3 text-sm text-slate-600">
              Database credentials are set in the <Code>.env</Code> file at the
              project root. The generated config reads these values
              automatically:
            </p>
            <CodeBlock title=".env">{`DB_HOST=127.0.0.1
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=secret
DB_NAME=my_app`}</CodeBlock>
            <p className="mt-3 text-sm text-slate-600">
              For SQLite, only <Code>DB_NAME</Code> is needed — it becomes the
              file path:
            </p>
            <CodeBlock title=".env (SQLite)">{`DB_NAME=./database.sqlite`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Migrations</h3>
            <p className="mt-3 text-sm text-slate-600">
              Migrations let you version-control your database schema. Create a
              new migration:
            </p>
            <CodeBlock title="Terminal">{`forgejs make:migration create_posts_table`}</CodeBlock>
            <p className="mt-3 text-sm text-slate-600">
              This generates a timestamped file in <Code>apps/api/database/migrations/</Code>.
              Edit the <Code>up</Code> and <Code>down</Code> functions to define your schema change:
            </p>
            <CodeBlock title="database/migrations/20240101120000_create_posts_table.ts">{`export async function up(knex) {
  return knex.schema.createTable('posts', (table) => {
    table.increments('id').primary();
    table.string('title').notNullable();
    table.text('body');
    table.integer('user_id').unsigned().references('id').inTable('users');
    table.timestamps(true, true);
  });
}

export async function down(knex) {
  return knex.schema.dropTable('posts');
}`}</CodeBlock>

            <p className="mt-5 text-sm text-slate-600">Run all pending migrations:</p>
            <CodeBlock title="Terminal">{`forgejs db:migrate`}</CodeBlock>

            <p className="mt-3 text-sm text-slate-600">Roll back the last batch:</p>
            <CodeBlock title="Terminal">{`forgejs db:rollback`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Seeders</h3>
            <p className="mt-3 text-sm text-slate-600">
              Seeders populate your database with test or default data:
            </p>
            <CodeBlock title="Terminal">{`forgejs make:seeder UserSeeder`}</CodeBlock>
            <p className="mt-3 text-sm text-slate-600">Run all seeders, or a specific one:</p>
            <CodeBlock title="Terminal">{`forgejs db:seed
forgejs db:seed UserSeeder`}</CodeBlock>
          </section>

          {/* Authentication */}
          <section id="authentication" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              Authentication
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              ForgeJS supports two authentication strategies: <strong>session-based</strong>{" "}
              (Redis-backed) and <strong>JWT</strong>. Both include argon2id
              password hashing, CSRF protection on auth routes, and
              refresh-token revocation on logout.
            </p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Setting up authentication</h3>
            <p className="mt-3 text-sm text-slate-600">
              If you chose an auth strategy during <Code>forgejs new</Code>, authentication
              is already configured. To add auth to an existing project:
            </p>
            <CodeBlock title="Terminal">{`forgejs make:auth session
# or
forgejs make:auth jwt`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Pre-built auth pages</h3>
            <p className="mt-3 text-sm text-slate-600">
              Generate ready-made Sign Up and Sign In pages for the React frontend:
            </p>
            <CodeBlock title="Terminal">{`forgejs make:auth-pages`}</CodeBlock>
            <p className="mt-3 text-sm text-slate-600">
              This creates styled forms in <Code>apps/web/src/pages/</Code> that
              connect to the auth API endpoints.
            </p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Role-based access control</h3>
            <p className="mt-3 text-sm text-slate-600">
              ForgeJS includes RBAC middleware for protecting routes by role or
              permission:
            </p>
            <CodeBlock title="routes/admin.ts">{`import { requireRole, requirePermission } from '../app/Middleware/auth';

export default async function (fastify) {
  // Only users with the "admin" role
  fastify.get('/admin/dashboard', {
    preHandler: [requireRole('admin')]
  }, DashboardController.index);

  // Users with the "edit-posts" permission
  fastify.put('/posts/:id', {
    preHandler: [requirePermission('edit-posts')]
  }, PostController.update);
}`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Managing user roles</h3>
            <p className="mt-3 text-sm text-slate-600">
              Assign roles to users through the CLI:
            </p>
            <CodeBlock title="Terminal">{`forgejs user:role jane@example.com admin`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">OIDC Single Sign-On</h3>
            <p className="mt-3 text-sm text-slate-600">
              ForgeJS supports OpenID Connect SSO using the Authorization Code
              flow with PKCE. Configure your identity provider in the{" "}
              <Code>.env</Code> file:
            </p>
            <CodeBlock title=".env">{`OIDC_ISSUER=https://accounts.google.com
OIDC_CLIENT_ID=your-client-id
OIDC_CLIENT_SECRET=your-client-secret
OIDC_REDIRECT_URI=http://localhost:4000/auth/callback`}</CodeBlock>
          </section>

          {/* Controllers */}
          <section id="controllers" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              Controllers &amp; Routes
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              Controllers are the entry point for HTTP requests. They live in
              <Code>apps/api/src/app/Http/Controllers/</Code> and handle
              request parsing, validation, and response formatting.
            </p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Generate a controller</h3>
            <CodeBlock title="Terminal">{`forgejs make:controller PostController`}</CodeBlock>
            <p className="mt-3 text-sm text-slate-600">
              This creates a new controller file with a standard structure:
            </p>
            <CodeBlock title="Http/Controllers/PostController.ts">{`export default class PostController {
  static async index(request, reply) {
    // List all posts
  }

  static async show(request, reply) {
    // Show a single post
  }

  static async store(request, reply) {
    // Create a new post
  }

  static async update(request, reply) {
    // Update a post
  }

  static async destroy(request, reply) {
    // Delete a post
  }
}`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Generate a route</h3>
            <p className="mt-3 text-sm text-slate-600">
              Create a route file and optionally wire it to a controller:
            </p>
            <CodeBlock title="Terminal">{`forgejs make:route posts --controller Post`}</CodeBlock>
            <p className="mt-3 text-sm text-slate-600">
              This creates a route file in <Code>apps/api/routes/</Code> and
              automatically registers it with Fastify:
            </p>
            <CodeBlock title="routes/posts.ts">{`import PostController from '../app/Http/Controllers/PostController';

export default async function (fastify) {
  fastify.get('/posts', PostController.index);
  fastify.get('/posts/:id', PostController.show);
  fastify.post('/posts', PostController.store);
  fastify.put('/posts/:id', PostController.update);
  fastify.delete('/posts/:id', PostController.destroy);
}`}</CodeBlock>
          </section>

          {/* Models */}
          <section id="models" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              Models
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              Models define how your application interacts with the database.
              ForgeJS generates different model structures depending on whether
              you chose a SQL or MongoDB database.
            </p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Generate a model</h3>
            <CodeBlock title="Terminal">{`forgejs make:model Post`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">SQL models (Knex)</h3>
            <p className="mt-3 text-sm text-slate-600">
              For PostgreSQL, MySQL, or SQLite projects, models use Knex with
              built-in relationship helpers:
            </p>
            <CodeBlock title="Models/Post.ts (SQL)">{`import { Model } from '../lib/Model';

export default class Post extends Model {
  static tableName = 'posts';

  // Define relationships
  static relations = {
    author: this.belongsTo('User', 'user_id'),
    comments: this.hasMany('Comment', 'post_id'),
    tags: this.belongsToMany('Tag', 'post_tags'),
  };
}`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">MongoDB models (Mongoose)</h3>
            <p className="mt-3 text-sm text-slate-600">
              For MongoDB projects, models use Mongoose schemas:
            </p>
            <CodeBlock title="Models/Post.ts (MongoDB)">{`import { Schema, model } from 'mongoose';

const PostSchema = new Schema({
  title: { type: String, required: true },
  body: { type: String },
  author: { type: Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

export default model('Post', PostSchema);`}</CodeBlock>
          </section>

          {/* Middleware */}
          <section id="middleware" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              Middleware
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              Middleware runs before your route handlers and can modify requests,
              validate input, check authentication, or short-circuit responses.
            </p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Generate middleware</h3>
            <CodeBlock title="Terminal">{`forgejs make:middleware LogRequest`}</CodeBlock>
            <CodeBlock title="Middleware/LogRequest.ts">{`export default async function LogRequest(request, reply) {
  console.log(\`[\${request.method}] \${request.url}\`);
  // Call no reply method to continue to the next handler
}`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Using middleware</h3>
            <p className="mt-3 text-sm text-slate-600">
              Apply middleware to routes using Fastify&apos;s <Code>preHandler</Code> hook:
            </p>
            <CodeBlock title="routes/posts.ts">{`import LogRequest from '../app/Middleware/LogRequest';

export default async function (fastify) {
  fastify.get('/posts', {
    preHandler: [LogRequest]
  }, PostController.index);
}`}</CodeBlock>
            <Callout type="tip">
              ForgeJS pre-registers several middleware out of the box: Helmet for
              security headers, rate limiting, CORS, and session/JWT
              verification on protected routes.
            </Callout>
          </section>

          {/* Services */}
          <section id="services" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              Services
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              Services contain your business logic, keeping controllers thin.
              They are the right place for complex operations, external API
              calls, and multi-step workflows.
            </p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Generate a service</h3>
            <CodeBlock title="Terminal">{`forgejs make:service PostService`}</CodeBlock>
            <CodeBlock title="Services/PostService.ts">{`import Post from '../Models/Post';

export default class PostService {
  static async getAllPosts() {
    return Post.query().orderBy('created_at', 'desc');
  }

  static async createPost(data) {
    return Post.query().insert(data);
  }

  static async getPostById(id) {
    return Post.query().findById(id);
  }

  static async updatePost(id, data) {
    return Post.query().patchAndFetchById(id, data);
  }

  static async deletePost(id) {
    return Post.query().deleteById(id);
  }
}`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Using services in controllers</h3>
            <CodeBlock title="Http/Controllers/PostController.ts">{`import PostService from '../../Services/PostService';

export default class PostController {
  static async index(request, reply) {
    const posts = await PostService.getAllPosts();
    return reply.send({ data: posts });
  }

  static async store(request, reply) {
    const post = await PostService.createPost(request.body);
    return reply.code(201).send({ data: post });
  }
}`}</CodeBlock>
          </section>

          {/* Events & Listeners */}
          <section id="events-listeners" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              Events &amp; Listeners
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              ForgeJS includes an in-process event system for decoupling
              side-effects from your main logic. When something happens (an
              event), one or more listeners respond.
            </p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Create an event</h3>
            <CodeBlock title="Terminal">{`forgejs make:event OrderPlaced`}</CodeBlock>
            <CodeBlock title="Events/OrderPlaced.ts">{`export default class OrderPlaced {
  constructor(public order: any) {}
}`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Create a listener</h3>
            <p className="mt-3 text-sm text-slate-600">
              Use the <Code>--on</Code> flag to bind the listener to an event:
            </p>
            <CodeBlock title="Terminal">{`forgejs make:listener SendOrderEmail --on OrderPlaced`}</CodeBlock>
            <CodeBlock title="Listeners/SendOrderEmail.ts">{`import OrderPlaced from '../Events/OrderPlaced';

export default class SendOrderEmail {
  async handle(event: OrderPlaced) {
    // Send confirmation email to the customer
    await mail.send({
      to: event.order.customerEmail,
      subject: 'Order Confirmation',
      template: 'order-confirmation',
      data: { order: event.order },
    });
  }
}`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Dispatching events</h3>
            <p className="mt-3 text-sm text-slate-600">
              Fire an event from anywhere in your application:
            </p>
            <CodeBlock title="Services/OrderService.ts">{`import { dispatch } from '../lib/events';
import OrderPlaced from '../Events/OrderPlaced';

export default class OrderService {
  static async placeOrder(data) {
    const order = await Order.query().insert(data);
    dispatch(new OrderPlaced(order));
    return order;
  }
}`}</CodeBlock>
          </section>

          {/* Jobs & Queues */}
          <section id="jobs-queues" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              Jobs &amp; Queues
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              For heavy or time-consuming operations, ForgeJS provides
              BullMQ-powered background jobs backed by Redis. Jobs run outside
              the request cycle with automatic retries and exponential backoff.
            </p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Create a job</h3>
            <CodeBlock title="Terminal">{`forgejs make:job ProcessInvoice`}</CodeBlock>
            <CodeBlock title="Jobs/ProcessInvoice.ts">{`export default class ProcessInvoice {
  static queue = 'invoices';

  static options = {
    attempts: 3,
    backoff: { type: 'exponential', delay: 5000 },
  };

  async handle(data) {
    // Generate and send the invoice
    const pdf = await generatePDF(data.invoiceId);
    await emailService.send(data.customerEmail, pdf);
  }
}`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Dispatching jobs</h3>
            <CodeBlock>{`import { queue } from '../lib/queue';

await queue.add('ProcessInvoice', {
  invoiceId: invoice.id,
  customerEmail: customer.email,
});`}</CodeBlock>

            <Callout type="warning">
              Jobs require a running Redis instance. Set <Code>REDIS_URL</Code>{" "}
              in your <Code>.env</Code> file. Failed jobs that exhaust all
              retries are moved to a dead-letter queue for inspection.
            </Callout>
          </section>

          {/* Policies */}
          <section id="policies" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              Policies &amp; Authorization
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              Policies define who can perform which actions. They separate
              authorization logic from controllers for cleaner, testable code.
            </p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Create a policy</h3>
            <CodeBlock title="Terminal">{`forgejs make:policy PostPolicy`}</CodeBlock>
            <CodeBlock title="Policies/PostPolicy.ts">{`export default class PostPolicy {
  static update(user, post) {
    return user.id === post.user_id || user.role === 'admin';
  }

  static delete(user, post) {
    return user.role === 'admin';
  }
}`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Using Gate.authorize</h3>
            <p className="mt-3 text-sm text-slate-600">
              Check authorization in your controllers:
            </p>
            <CodeBlock title="Http/Controllers/PostController.ts">{`import { Gate } from '../../lib/Gate';
import PostPolicy from '../../Policies/PostPolicy';

export default class PostController {
  static async update(request, reply) {
    const post = await Post.query().findById(request.params.id);
    Gate.authorize(PostPolicy, 'update', request.user, post);

    const updated = await PostService.updatePost(post.id, request.body);
    return reply.send({ data: updated });
  }
}`}</CodeBlock>
            <p className="mt-3 text-sm text-slate-600">
              <Code>Gate.authorize</Code> throws a 403 Forbidden response if
              the policy returns <Code>false</Code>.
            </p>
          </section>

          {/* UI Components */}
          <section id="ui-components" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              UI Components
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              ForgeJS ships with 43 mobile-responsive Tailwind CSS components.
              Unlike a dependency you import, these are copied directly into
              your project — you own the source and can customize freely.
            </p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">List available components</h3>
            <CodeBlock title="Terminal">{`forgejs ui:list`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Add components</h3>
            <p className="mt-3 text-sm text-slate-600">
              Add one or more components at once. They are placed in{" "}
              <Code>apps/web/src/components/ui/</Code>:
            </p>
            <CodeBlock title="Terminal">{`forgejs ui:add navbar sidebar button card modal toast`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Remove components</h3>
            <CodeBlock title="Terminal">{`forgejs ui:remove sidebar drawer`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Component categories</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700 border-b border-slate-200">Category</th>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700 border-b border-slate-200">Components</th>
                  </tr>
                </thead>
                <tbody className="text-slate-600">
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Layout</td>
                    <td className="px-4 py-2.5">Navbar, Sidebar, Footer, Breadcrumb, Stepper, PageHeader, Divider</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Forms</td>
                    <td className="px-4 py-2.5">Button, Input, Dropdown, Checkbox, RadioGroup, Switch, Textarea, Select, Slider, SearchInput</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Surfaces</td>
                    <td className="px-4 py-2.5">Card, Modal, Tabs, Accordion, Drawer, Popover, ConfirmDialog</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Feedback</td>
                    <td className="px-4 py-2.5">Alert, Badge, Toast, ToastProvider, Spinner, Tooltip, Progress, Skeleton, EmptyState</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-medium">Data Display</td>
                    <td className="px-4 py-2.5">Avatar, Table, Pagination, StatCard, Rating, Timeline, DescriptionList, Chip</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Using the Toast component</h3>
            <p className="mt-3 text-sm text-slate-600">
              The Toast system uses a provider pattern. Wrap your app in{" "}
              <Code>ToastProvider</Code>, then use the <Code>useToast</Code>{" "}
              hook anywhere:
            </p>
            <CodeBlock title="main.tsx">{`import { ToastProvider } from './components/ui/ToastProvider';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <ToastProvider>
    <App />
  </ToastProvider>
);`}</CodeBlock>
            <CodeBlock title="Any component">{`import { useToast } from '../components/ui/ToastProvider';

function SaveButton() {
  const { toast } = useToast();

  const handleSave = async () => {
    await saveData();
    toast({ variant: 'success', title: 'Changes saved' });
  };

  return <button onClick={handleSave}>Save</button>;
}`}</CodeBlock>
          </section>

          {/* Material UI */}
          <section id="material-ui" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              Material UI
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              If you prefer Material UI over Tailwind components, ForgeJS can
              set it up for you:
            </p>
            <CodeBlock title="Terminal">{`forgejs ui:mui`}</CodeBlock>
            <p className="mt-3 text-sm text-slate-600">
              This installs Material UI, wires <Code>ThemeProvider</Code> and{" "}
              <Code>CssBaseline</Code> into your <Code>main.tsx</Code>, and
              gives you a base theme to customize. You can use MUI components
              alongside or instead of the built-in Tailwind components.
            </p>
          </section>

          {/* Testing */}
          <section id="testing" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              Testing
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              ForgeJS uses <strong>Vitest</strong> for testing. Tests live in{" "}
              <Code>apps/api/tests/Feature/</Code> and are designed to test
              your API endpoints as integration tests.
            </p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Generate a test</h3>
            <CodeBlock title="Terminal">{`forgejs make:test Post`}</CodeBlock>
            <p className="mt-3 text-sm text-slate-600">
              This creates a test file at{" "}
              <Code>apps/api/tests/Feature/Post.test.ts</Code>:
            </p>
            <CodeBlock title="tests/Feature/Post.test.ts">{`import { describe, it, expect } from 'vitest';
import { buildApp } from '../helpers';

describe('Post', () => {
  it('should list all posts', async () => {
    const app = await buildApp();

    const response = await app.inject({
      method: 'GET',
      url: '/posts',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toHaveProperty('data');
  });

  it('should create a post', async () => {
    const app = await buildApp();

    const response = await app.inject({
      method: 'POST',
      url: '/posts',
      payload: { title: 'Test Post', body: 'Content here' },
    });

    expect(response.statusCode).toBe(201);
  });
});`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Running tests</h3>
            <CodeBlock title="Terminal">{`cd apps/api
npx vitest`}</CodeBlock>
            <p className="mt-3 text-sm text-slate-600">
              Or run in watch mode during development:
            </p>
            <CodeBlock title="Terminal">{`npx vitest --watch`}</CodeBlock>
          </section>

          {/* Production Audit */}
          <section id="production-audit" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              Production Audit
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              Before deploying, run the built-in audit to check your project
              against production best practices:
            </p>
            <CodeBlock title="Terminal">{`forgejs audit`}</CodeBlock>
            <p className="mt-3 text-sm text-slate-600">
              The audit checks for:
            </p>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600 list-disc list-inside">
              <li>Environment variables are set correctly</li>
              <li>CORS origin is explicitly allowlisted (not wildcard)</li>
              <li>OpenAPI docs are disabled in production</li>
              <li>Rate limiting is configured</li>
              <li>Helmet security headers are active</li>
              <li>No high/critical vulnerabilities in production dependencies</li>
            </ul>
            <p className="mt-3 text-sm text-slate-600">
              Each check gets a <strong>pass</strong>, <strong>warn</strong>, or{" "}
              <strong>fail</strong> result with actionable guidance.
            </p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">GitHub branch protection</h3>
            <p className="mt-3 text-sm text-slate-600">
              ForgeJS can configure branch protection on your GitHub repository
              using the <Code>gh</Code> CLI:
            </p>
            <CodeBlock title="Terminal">{`# Preview what will change
forgejs gh:protect --dry-run

# Apply branch protection
forgejs gh:protect --yes

# Customize settings
forgejs gh:protect --branch main --reviews 2 --checks "ci"`}</CodeBlock>
          </section>

          {/* Deployment */}
          <section id="deployment" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              Deployment
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              ForgeJS projects come with Docker configuration out of the box.
            </p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Docker</h3>
            <p className="mt-3 text-sm text-slate-600">
              The generated <Code>docker-compose.yml</Code> includes services
              for the API, web app, database, and Redis. Start everything:
            </p>
            <CodeBlock title="Terminal">{`docker compose up --build`}</CodeBlock>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">CI/CD</h3>
            <p className="mt-3 text-sm text-slate-600">
              ForgeJS generates GitHub Actions workflows in <Code>.github/</Code>{" "}
              that handle:
            </p>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600 list-disc list-inside">
              <li>Running tests on pull requests</li>
              <li>Dependency vulnerability scanning</li>
              <li>CycloneDX SBOM generation</li>
              <li>CodeQL code analysis</li>
              <li>Dependabot automatic updates</li>
            </ul>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Environment variables</h3>
            <p className="mt-3 text-sm text-slate-600">
              For production, ensure these are set in your hosting environment:
            </p>
            <CodeBlock title="Production .env">{`NODE_ENV=production
PORT=4000
CORS_ORIGIN=https://yourdomain.com

# Database
DB_HOST=your-db-host
DB_PORT=5432
DB_USER=your-db-user
DB_PASSWORD=your-db-password
DB_NAME=your-db-name

# Redis (for sessions, jobs, cache)
REDIS_URL=redis://your-redis-host:6379

# Auth
JWT_SECRET=your-long-random-secret
SESSION_SECRET=your-long-random-secret`}</CodeBlock>
          </section>

          {/* CLI Reference */}
          <section id="cli-reference" className="mb-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 border-b border-slate-200 pb-3">
              CLI Reference
            </h2>
            <p className="mt-6 text-sm text-slate-600">
              Complete list of all ForgeJS CLI commands:
            </p>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Scaffolding</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700 border-b border-slate-200">Command</th>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700 border-b border-slate-200">Description</th>
                  </tr>
                </thead>
                <tbody className="text-slate-600">
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>forgejs new &lt;name&gt;</Code></td>
                    <td className="px-4 py-2.5">Create a new project</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Generators</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700 border-b border-slate-200">Command</th>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700 border-b border-slate-200">Description</th>
                  </tr>
                </thead>
                <tbody className="text-slate-600">
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>make:controller &lt;Name&gt;</Code></td>
                    <td className="px-4 py-2.5">Generate a controller</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>make:middleware &lt;Name&gt;</Code></td>
                    <td className="px-4 py-2.5">Generate middleware</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>make:model &lt;Name&gt;</Code></td>
                    <td className="px-4 py-2.5">Generate a model</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>make:service &lt;Name&gt;</Code></td>
                    <td className="px-4 py-2.5">Generate a service</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>make:request &lt;Name&gt;</Code></td>
                    <td className="px-4 py-2.5">Generate a request validator</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>make:route &lt;name&gt;</Code></td>
                    <td className="px-4 py-2.5">Generate a route file (use <Code>-c</Code> to wire a controller)</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>make:migration &lt;name&gt;</Code></td>
                    <td className="px-4 py-2.5">Generate a database migration</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>make:seeder &lt;Name&gt;</Code></td>
                    <td className="px-4 py-2.5">Generate a database seeder</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>make:job &lt;Name&gt;</Code></td>
                    <td className="px-4 py-2.5">Generate a background job</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>make:event &lt;Name&gt;</Code></td>
                    <td className="px-4 py-2.5">Generate an event class</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>make:listener &lt;Name&gt;</Code></td>
                    <td className="px-4 py-2.5">Generate a listener (use <Code>--on</Code> to bind to an event)</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>make:policy &lt;Name&gt;</Code></td>
                    <td className="px-4 py-2.5">Generate an authorization policy</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>make:test &lt;Name&gt;</Code></td>
                    <td className="px-4 py-2.5">Generate a feature test</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>make:auth &lt;strategy&gt;</Code></td>
                    <td className="px-4 py-2.5">Add authentication (<Code>session</Code> or <Code>jwt</Code>)</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>make:auth-pages</Code></td>
                    <td className="px-4 py-2.5">Generate Sign Up / Sign In pages</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Database</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700 border-b border-slate-200">Command</th>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700 border-b border-slate-200">Description</th>
                  </tr>
                </thead>
                <tbody className="text-slate-600">
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>db:migrate</Code></td>
                    <td className="px-4 py-2.5">Run pending migrations</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>db:rollback</Code></td>
                    <td className="px-4 py-2.5">Roll back last migration batch</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>db:seed [name]</Code></td>
                    <td className="px-4 py-2.5">Run all seeders or a specific one</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">UI</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700 border-b border-slate-200">Command</th>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700 border-b border-slate-200">Description</th>
                  </tr>
                </thead>
                <tbody className="text-slate-600">
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>ui:list</Code></td>
                    <td className="px-4 py-2.5">List all available components</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>ui:add &lt;names...&gt;</Code></td>
                    <td className="px-4 py-2.5">Add components to your project</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>ui:remove &lt;names...&gt;</Code></td>
                    <td className="px-4 py-2.5">Remove components from your project</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>ui:mui</Code></td>
                    <td className="px-4 py-2.5">Install and configure Material UI</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="mt-8 text-lg font-semibold text-slate-900">Operations</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700 border-b border-slate-200">Command</th>
                    <th className="text-left px-4 py-2.5 font-semibold text-slate-700 border-b border-slate-200">Description</th>
                  </tr>
                </thead>
                <tbody className="text-slate-600">
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>dev</Code></td>
                    <td className="px-4 py-2.5">Start API and web in development mode</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>info</Code></td>
                    <td className="px-4 py-2.5">Show project configuration</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>audit</Code></td>
                    <td className="px-4 py-2.5">Run production readiness scorecard</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>gh:protect</Code></td>
                    <td className="px-4 py-2.5">Configure GitHub branch protection</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-mono text-xs"><Code>user:role &lt;email&gt; &lt;role&gt;</Code></td>
                    <td className="px-4 py-2.5">Assign a role to a user</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Bottom nav */}
          <div className="mt-16 flex items-center justify-between border-t border-slate-200 pt-8">
            <a
              href="https://github.com/sahachamod/Forgejs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              View source on GitHub &rarr;
            </a>
            <a
              href="https://www.npmjs.com/package/@sahan_chamod/forgejs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-primary hover:text-primary-dark transition-colors"
            >
              npm package &rarr;
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
