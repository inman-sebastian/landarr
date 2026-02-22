#!/bin/bash

# Create a new integration

GITHUB_USER_NAME=$(git config user.name)
GITHUB_USER_EMAIL=$(git config user.email)

HAS_UNCOMMITTED_CHANGES=$(git status --porcelain)

# if [ -n "$HAS_UNCOMMITTED_CHANGES" ]; then
#     echo "You have uncommitted changes. Please commit or stash them before creating a new integration."
#     exit 1
# fi

# Prompt the user for the name of the integration
read -p "What is the name of the integration? " integration_name

# Check if the integration already exists
if [ -d "plugins/integrations/$integration_name" ]; then
    echo "The integration already exists. Please choose a different name."
    exit 1
fi

echo "GITHUB_USER_NAME: $GITHUB_USER_NAME"
echo "GITHUB_USER_EMAIL: $GITHUB_USER_EMAIL"
echo "integration_name: $integration_name"

# Create the integration
# mkdir -p "plugins/integrations/$integration_name"
# touch "plugins/integrations/$integration_name/package.json"
# touch "plugins/integrations/$integration_name/tsconfig.json"
# touch "plugins/integrations/$integration_name/src/index.ts"
