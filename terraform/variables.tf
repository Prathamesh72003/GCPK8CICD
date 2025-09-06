variable "project_id" {
  description = "The GCP project ID to deploy resources into"
  type        = string
}

variable "region" {
  description = "The GCP region to deploy resources into"
  type        = string
  default     = "us-central1"
}

variable "db_name" {
  default = "graphql_db"
}
variable "db_user" {
  default = "appuser"
}
variable "db_password" {}