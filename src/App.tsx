/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Server, Shield, Database, LayoutTemplate, Terminal } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 flex flex-col font-sans selection:bg-indigo-500/30">
      <main className="flex-1 max-w-4xl mx-auto w-full p-6 sm:p-12 mt-12">
        <div className="flex flex-col gap-8">

          <header className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium">
              <Server className="w-4 h-4" />
              <span>System Status: Online</span>
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-white">
              Marketplace REST API Server
            </h1>
            <p className="text-neutral-400 max-w-2xl leading-relaxed text-lg">
              This is the frontend client serving the Spring Boot backend architecture.
              The backend provides highly secure, robust endpoints for the inventory management system.
            </p>
          </header>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-3">
               <Shield className="w-6 h-6 text-emerald-400" />
               <h3 className="font-medium text-neutral-200">JWT Security & Roles</h3>
               <p className="text-sm text-neutral-500">Stateless authentication with ROLE_ADMIN and ROLE_CUSTOMER authorization boundaries.</p>
            </div>
            <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-3">
               <Database className="w-6 h-6 text-blue-400" />
               <h3 className="font-medium text-neutral-200">JPA & MySQL</h3>
               <p className="text-sm text-neutral-500">Clean Entity relationships (Many-to-Many), auto DDL setup, and custom JPA Specifications.</p>
            </div>
            <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-3">
               <LayoutTemplate className="w-6 h-6 text-amber-400" />
               <h3 className="font-medium text-neutral-200">Clean Architecture</h3>
               <p className="text-sm text-neutral-500">Controller, Service, Repository patterns. Global @ControllerAdvice error handling.</p>
            </div>
            <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-3">
               <Terminal className="w-6 h-6 text-pink-400" />
               <h3 className="font-medium text-neutral-200">Terminal Access</h3>
               <p className="text-sm text-neutral-500">Backend running normally. Access Swagger UI on port 8080 for API interactions.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
