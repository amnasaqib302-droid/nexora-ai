"""Version 1.0 service catalogue and intake metadata.

Keep this data separate from conversation logic so administrators can later
manage service templates without rewriting the chat orchestration.
"""
from typing import Any

SERVICE_CATALOG: list[dict[str, Any]] = [
    {
        "id": "website-development",
        "name": "Website Development",
        "description": "Business websites, landing pages, portfolios, and web applications.",
        "intake_fields": ["project_purpose", "target_audience", "pages", "features", "design_references", "content_status", "integrations", "hosting_domain"],
    },
    {
        "id": "mobile-app-development",
        "name": "Mobile App Development",
        "description": "Mobile applications for supported platforms.",
        "intake_fields": ["platforms", "user_types", "core_features", "user_flows", "backend_api", "notifications", "integrations"],
    },
    {
        "id": "ai-development-automation",
        "name": "AI Development & Automation",
        "description": "AI-powered applications, assistants, and workflow automation.",
        "intake_fields": ["business_problem", "inputs_outputs", "workflow", "integrations", "model_constraints", "human_review", "success_criteria"],
    },
    {
        "id": "software-development",
        "name": "Software Development",
        "description": "Custom business software and internal tools.",
        "intake_fields": ["business_process", "users_roles", "modules", "data_reports", "integrations", "deployment", "maintenance"],
    },
    {
        "id": "graphic-design-branding",
        "name": "Graphic Design & Branding",
        "description": "Brand identity and visual design deliverables.",
        "intake_fields": ["brand_brief", "target_audience", "deliverables", "formats", "dimensions", "references", "revision_expectations"],
    },
    {
        "id": "video-editing-animation",
        "name": "Video Editing & Animation",
        "description": "Video editing, motion graphics, and animation.",
        "intake_fields": ["source_assets", "duration", "aspect_ratio", "style", "captions_language", "audio", "animation_needs", "number_of_versions"],
    },
    {
        "id": "digital-marketing",
        "name": "Digital Marketing",
        "description": "Digital campaigns, content strategy, and channel management.",
        "intake_fields": ["business_goals", "channels", "target_audience", "geography", "existing_assets", "campaign_duration", "measurement"],
    },
    {
        "id": "custom-project",
        "name": "Custom Projects",
        "description": "Projects that need a tailored discovery conversation.",
        "intake_fields": ["project_idea", "problem_to_solve", "desired_outcome", "constraints", "success_criteria"],
    },
]
