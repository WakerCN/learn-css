# 确保使用项目要求的 Node 版本后再启动 dev 服务
dev:
	. "$$HOME/.nvm/nvm.sh"; \
	nvm use; \
	npm run dev
