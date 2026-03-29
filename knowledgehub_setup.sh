#!/bin/bash
#
# KnowledgeHub_2 セットアップスクリプト
# 
# 使用例:
#   bash knowledgehub_setup.sh \
#     --project-dir my-app \
#     --display-name "KnowledgeHub_2" \
#     --environment-id "<environmentId>" \
#     --table knowledgehub_knowledgeitems \
#     --table knowledgehub_categories \
#     --build
#
# 注意:
# - このスクリプトは bash 系シェル用です (Git Bash / WSL / macOS / Linux)
# - Windows の cmd.exe では動作しません
# - pac auth create は事前に実行しておく必要があります

set -e

# デフォルト値
PROJECT_DIR=""
DISPLAY_NAME="KnowledgeHub_2"
ENVIRONMENT_ID=""
TABLES=()
DO_BUILD=false
DO_PUSH=false

# ヘルプ表示
show_help() {
    echo "Usage: $0 [options]"
    echo ""
    echo "Options:"
    echo "  --project-dir <dir>       プロジェクトディレクトリ名 (必須)"
    echo "  --display-name <name>     アプリ表示名 (デフォルト: KnowledgeHub_2)"
    echo "  --environment-id <id>     Power Platform 環境 ID (必須)"
    echo "  --table <name>            Dataverse テーブル論理名 (複数指定可)"
    echo "  --build                   ビルドを実行"
    echo "  --push                    ビルド後に push を実行"
    echo "  --help                    このヘルプを表示"
    echo ""
    echo "Example:"
    echo "  $0 --project-dir my-app --environment-id abc-123 --table mytable --build"
}

# 引数解析
while [[ $# -gt 0 ]]; do
    case $1 in
        --project-dir)
            PROJECT_DIR="$2"
            shift 2
            ;;
        --display-name)
            DISPLAY_NAME="$2"
            shift 2
            ;;
        --environment-id)
            ENVIRONMENT_ID="$2"
            shift 2
            ;;
        --table)
            TABLES+=("$2")
            shift 2
            ;;
        --build)
            DO_BUILD=true
            shift
            ;;
        --push)
            DO_BUILD=true
            DO_PUSH=true
            shift
            ;;
        --help)
            show_help
            exit 0
            ;;
        *)
            echo "Unknown option: $1"
            show_help
            exit 1
            ;;
    esac
done

# 必須パラメータチェック
if [[ -z "$PROJECT_DIR" ]]; then
    echo "Error: --project-dir is required"
    show_help
    exit 1
fi

if [[ -z "$ENVIRONMENT_ID" ]]; then
    echo "Error: --environment-id is required"
    show_help
    exit 1
fi

# コマンド存在確認
echo "=== Checking required commands ==="
for cmd in node npm git pac; do
    if ! command -v $cmd &> /dev/null; then
        echo "Error: $cmd is not installed"
        exit 1
    fi
    echo "  $cmd: OK"
done

# バージョン表示
echo ""
echo "=== Versions ==="
echo "  Node.js: $(node -v)"
echo "  npm: $(npm -v)"
echo "  Git: $(git --version)"
echo "  PAC CLI: $(pac --version 2>&1 | head -1)"

# プロジェクト作成
echo ""
echo "=== Creating project: $PROJECT_DIR ==="
if [[ -d "$PROJECT_DIR" ]]; then
    echo "Error: Directory $PROJECT_DIR already exists"
    exit 1
fi

npx degit microsoft/PowerAppsCodeApps/templates/starter#main "$PROJECT_DIR"
cd "$PROJECT_DIR"

# npm install
echo ""
echo "=== Installing dependencies ==="
npm install

# pac code init
echo ""
echo "=== Initializing Code App ==="
pac code init --environment "$ENVIRONMENT_ID" --displayName "$DISPLAY_NAME"

# Dataverse テーブル接続
if [[ ${#TABLES[@]} -gt 0 ]]; then
    echo ""
    echo "=== Adding Dataverse tables ==="
    for table in "${TABLES[@]}"; do
        echo "  Adding table: $table"
        pac code add-data-source -a dataverse -t "$table" || echo "  Warning: Failed to add $table (table may not exist yet)"
    done
fi

# ビルド
if [[ "$DO_BUILD" == true ]]; then
    echo ""
    echo "=== Building ==="
    npm run build
fi

# プッシュ
if [[ "$DO_PUSH" == true ]]; then
    echo ""
    echo "=== Pushing to Power Apps ==="
    pac code push
fi

echo ""
echo "=== Setup complete ==="
echo "Project directory: $PROJECT_DIR"
echo ""
echo "Next steps:"
echo "  cd $PROJECT_DIR"
echo "  npm run dev"
echo ""
echo "To deploy:"
echo "  npm run build"
echo "  pac code push"
