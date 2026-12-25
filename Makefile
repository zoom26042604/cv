SRC   := cv.typ
STAGE := Nathan_FERRE_CV_Stage.pdf
ALT   := Nathan_FERRE_CV_Alternance.pdf
TYPST := TYPST_FONT_PATHS=fonts mise exec -- typst

.PHONY: all pdf check watch preview
all: pdf check

pdf:
	$(TYPST) compile --input cible=stage $(SRC) $(STAGE)
	$(TYPST) compile --input cible=alternance $(SRC) $(ALT)

check: pdf
	@echo "##### CV Stage"; ./scripts/ats_check.sh $(STAGE) $(OFFRE)
	@echo "##### CV Alternance"; ./scripts/ats_check.sh $(ALT) $(OFFRE)

watch:
	$(TYPST) watch --input cible=$(or $(CIBLE),alternance) $(SRC) Nathan_FERRE_CV_$(or $(CIBLE),alternance).pdf

preview:
	$(TYPST) compile --input cible=stage --format png --ppi 110 $(SRC) preview-stage.png
	$(TYPST) compile --input cible=alternance --format png --ppi 110 $(SRC) preview-alternance.png
