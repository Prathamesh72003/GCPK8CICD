provider "google" {
  project = var.project_id
  region  = var.region
}

resource "google_container_cluster" "primary" {
  name     = "demo-gke"
  location = var.region
  initial_node_count = 1
  node_config {
    machine_type = "e2-small"
    disk_size_gb = 50
  }
}

# Cloud SQL Postgres Instance
resource "google_sql_database_instance" "postgres_instance" {
  name             = "pg-instance"
  database_version = "POSTGRES_14"
  region           = var.region

  settings {
    tier = "db-f1-micro" # dev size
  }
}

# Database
resource "google_sql_database" "default" {
  name     = var.db_name
  instance = google_sql_database_instance.postgres_instance.name
}

# User
resource "google_sql_user" "users" {
  name     = var.db_user
  instance = google_sql_database_instance.postgres_instance.name
  password = var.db_password
}

resource "google_service_account" "gke_sa" {
  account_id   = "gke-service-account"
  display_name = "GKE Service Account"
}

resource "google_project_iam_binding" "gke_sql_client" {
  project = var.project_id
  role    = "roles/cloudsql.client"

  members = [
    "serviceAccount:${google_service_account.gke_sa.email}"
  ]
}


