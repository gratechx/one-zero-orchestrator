
export const MERMAID_DIAGRAM = `
flowchart TD
    subgraph User Interface
        UI[💻 4D Infrastructure Hologram <br>(React, Three.js, xterm.js)]
    end

    subgraph Orchestration Layer (Node.js)
        Router(🤖 SmartRouter)
        UI --> Router
    end

    subgraph "Council of Agents (MoE)"
        Architect[🧠 The Architect <br>(GPT-4o for Planning)]
        Engineer[🛠️ The Engineer <br>(DeepSeek Coder V2 for Code)]
        Analyst[📊 The Analyst <br>(Gemini 1.5 Pro for Logs)]
        Judge[⚖️ The Judge <br>(Lightweight Model for Verification)]
    end

    subgraph "Security & Sentinel Layer"
        Firewall(🛡️ Neural Firewall <br>(BERT-based))
        JIT(🔑 JIT Access Control <br>(Vault))
    end
    
    subgraph "Execution Layer"
        Shadow(👻 Shadow Execution Sandbox)
        Prod[🌐 Production Environment]
    end

    subgraph Data Layer
        DB[(🗄️ PostgreSQL/Redis/ChromaDB)]
        Audit(📝 AuditLogs & AgentDecisions)
        DB --> Audit
    end

    Router -- "User Prompt" --> Firewall
    Firewall -- "Sanitized Prompt" --> Router

    Router -- "Selects Expert" --> Architect
    Router -- "Selects Expert" --> Engineer
    Router -- "Selects Expert" --> Analyst
    
    Architect -- "High-level Plan" --> Judge
    Engineer -- "Generated Script" --> Judge
    Analyst -- "Log Analysis" --> Judge

    Judge -- "Verified Action" --> Shadow

    Shadow -- "Command" --> JIT
    JIT -- "Ephemeral Credentials" --> Shadow

    subgraph "Shadow Execution"
        direction LR
        A(1. Spin up MicroVM/Docker) --> B(2. Execute Command)
        B --> C(3. Validate Outcome)
        C --> D(4. Destroy Container)
    end

    Shadow -- "Validation Success" --> Prod
    Prod -- "Execute Command" --> Audit
    Shadow -- "Validation Failure" --> Audit

    Prod -- "System State" --> DB
    UI -- "Visualizes" --> DB

    style UI fill:#1a202c,stroke:#08f7fe,stroke-width:2px,color:#f0f0f0
    style Router fill:#4a5568,stroke:#f5d300,stroke-width:2px,color:#f0f0f0
    style Architect fill:#2d3748,stroke:#6366f1,stroke-width:1px,color:#f0f0f0
    style Engineer fill:#2d3748,stroke:#ec4899,stroke-width:1px,color:#f0f0f0
    style Analyst fill:#2d3748,stroke:#f59e0b,stroke-width:1px,color:#f0f0f0
    style Judge fill:#2d3748,stroke:#10b981,stroke-width:2px,color:#f0f0f0
    style Shadow fill:#4a5568,stroke:#ff00ff,stroke-width:2px,color:#f0f0f0
    style Prod fill:#1e40af,stroke:#3b82f6,stroke-width:2px,color:#f0f0f0
    style Firewall fill:#7f1d1d,stroke:#ef4444,stroke-width:2px,color:#f0f0f0
    style JIT fill:#7c2d12,stroke:#f97316,stroke-width:2px,color:#f0f0f0
    style DB fill:#164e63,stroke:#06b6d4,stroke-width:2px,color:#f0f0f0
`;

export const SQL_SCHEMA = `
-- Table to log every action taken by the agents and their outcomes.
CREATE TABLE AuditLogs (
    log_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    timestamp TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    agent_name VARCHAR(50) NOT NULL,
    action_type VARCHAR(50) NOT NULL, -- e.g., 'COMMAND_EXECUTION', 'PLAN_GENERATION'
    target_resource VARCHAR(255), -- e.g., 'server-01', 'docker-container-xyz'
    command_executed TEXT,
    execution_environment VARCHAR(20) NOT NULL CHECK (execution_environment IN ('SHADOW', 'PRODUCTION')),
    exit_code INT,
    stdout TEXT,
    stderr TEXT,
    status VARCHAR(20) NOT NULL CHECK (status IN ('SUCCESS', 'FAILURE', 'PENDING')),
    error_message TEXT,
    correlation_id UUID NOT NULL -- To link related logs together
);

-- Table to store the decisions made by the 'Council of Agents'.
CREATE TABLE AgentDecisions (
    decision_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    timestamp TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    user_prompt TEXT NOT NULL,
    sanitized_prompt TEXT,
    smart_router_decision VARCHAR(50), -- e.g., 'ROUTE_TO_ENGINEER'
    architect_plan TEXT,
    engineer_script TEXT,
    analyst_findings TEXT,
    judge_verification_passed BOOLEAN,
    judge_reasoning TEXT,
    final_action TEXT,
    related_log_id UUID REFERENCES AuditLogs(log_id),
    correlation_id UUID NOT NULL
);

-- Add indexes for performance
CREATE INDEX idx_auditlogs_timestamp ON AuditLogs(timestamp);
CREATE INDEX idx_auditlogs_correlation_id ON AuditLogs(correlation_id);
CREATE INDEX idx_agentdecisions_correlation_id ON AgentDecisions(correlation_id);
`;
