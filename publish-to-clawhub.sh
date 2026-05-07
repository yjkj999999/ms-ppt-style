#!/bin/bash
# Publish MS-PPT-Skill to ClawHub and GitHub

set -e

SKILL_NAME="ms-ppt-style"
VERSION="1.0.0"
SKILL_FILE="${SKILL_NAME}.skill"

echo "📦 Packaging ${SKILL_NAME} v${VERSION}..."

# Package the skill
python3 scripts/package_skill.py . dist

# Verify package
if [ ! -f "dist/${SKILL_FILE}" ]; then
    echo "❌ Packaging failed"
    exit 1
fi

echo "✅ Packaged: dist/${SKILL_FILE}"

# GitHub Release
echo ""
echo "🚀 Creating GitHub Release..."
echo "Run the following command to create a release:"
echo ""
echo "  gh release create v${VERSION} dist/${SKILL_FILE} \\"
echo "    --title \"MS-PPT-Style v${VERSION}\" \\"
echo "    --notes \"Morgan Stanley PPT style generator for OpenClaw/WorkBuddy/QClaw\""
echo ""

# ClawHub Upload Instructions
echo "📤 To publish to ClawHub:"
echo ""
echo "1. Visit: https://clawhub.ai/publish-skill"
echo "2. Sign in with your account"
echo "3. Upload: dist/${SKILL_FILE}"
echo "4. Fill in skill details:"
echo "   - Name: ${SKILL_NAME}"
echo "   - Description: Morgan Stanley classic PPT style generator"
echo "   - Tags: pptx, presentation, finance, morgan-stanley"
echo ""

echo "✅ Ready to publish!"
