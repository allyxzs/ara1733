.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1733 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1733 demo
grafico:
	./bin/ara1733 grafico assets/grafico.svg
serve:
	./bin/ara1733 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1733 grafico /tmp/ara1733-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1733-grafico-check.svg
	./bin/ara1733 demo > /dev/null
	./bin/ara1733 plan exemplo/rugby.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
