#!/usr/bin/env bash
# WAXLO · organiza o repo eleva-empreendimentos
# Uso (na raiz do repo, com o zip do kit extraído em ./eleva-repo-kit):
#   bash eleva-repo-kit/organizar-repo.sh
set -euo pipefail
KIT="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(pwd)"
[ -f "$ROOT/logo.jpg" ] || { echo "Rode na raiz do repo eleva-empreendimentos"; exit 1; }

mkdir -p _brutos/instagram/imagens _brutos/instagram/videos _brutos/logo
mv_if(){ [ -e "$1" ] && git mv -k "$1" "$2" 2>/dev/null || { [ -e "$1" ] && mv "$1" "$2"; } || true; }

# imagens — carrossel 3x2 (linha1 a,b,c · linha2 d,e,f)
mv_if SaveClip.App_613635615_17844816057670483_7217824008319363212_n.jpg _brutos/instagram/imagens/carrossel-fachada-1a.jpg
mv_if SaveClip.App_612537619_17844815844670483_8328856049113212374_n.jpg _brutos/instagram/imagens/carrossel-fachada-1b.jpg
mv_if SaveClip.App_615340346_17844815679670483_2528144874993706020_n.jpg _brutos/instagram/imagens/carrossel-fachada-1c.jpg
mv_if SaveClip.App_615453817_17844815646670483_6584375442485182585_n.jpg _brutos/instagram/imagens/carrossel-fachada-2a.jpg
mv_if SaveClip.App_613111813_17844815409670483_3295252131203143871_n.jpg _brutos/instagram/imagens/carrossel-fachada-2b.jpg
mv_if SaveClip.App_613598440_17844815298670483_1427243683857099651_n.jpg _brutos/instagram/imagens/carrossel-fachada-2c.jpg
mv_if SaveClip.App_634424361_17853877134670483_636318517431520539_n.jpg  _brutos/instagram/imagens/portaria-letreiro.jpg
mv_if SaveClip.App_636994627_17853877779670483_8541508675637424382_n.jpg _brutos/instagram/imagens/fachada-perspectiva.jpg
mv_if SaveClip.App_639716573_17853877608670483_5649269252304606210_n.jpg _brutos/instagram/imagens/fachada-rua.jpg
mv_if SaveClip.App_696689149_17871425688670483_4078328534292966995_n.jpg _brutos/instagram/imagens/hall-elevador-com-texto.jpg
mv_if logo.jpg _brutos/logo/logo-150px.jpg

# vídeos
mv_if SaveClip.App_AQMI2Z0rgRvXsK7sepnVPwW7FlusZieE8c2etzFVulA_aEYS3qC6OblSYIsA6AsZ4W5vN6kzvabysjP68364B-OwsE8XG_t37rgZ1ec.mp4 _brutos/instagram/videos/v1-drone-localizacao.mp4
mv_if SaveClip.App_AQMwVWRneqpBsfPPgg4Efl2G1qg8F8uvL3GdayVdQ6qfaimsO8RfjcNVrev6356RSz4-4ZbjoEXA1cnCYoO16QP89b0bRhzlvUP_yZ8.mp4 _brutos/instagram/videos/v2-obra-entrevista-alvenaria.mp4
mv_if SaveClip.App_AQN1gv3GIHfCRZS1UlgPNVfBIxieXSQ5HBbo1TQk6MpK3YQtnfz4M0XUoWxT24kxTZg4k6TQikioMlOEac8e60fRhpnvSXIGniLDzYE.mp4 _brutos/instagram/videos/v3-collab-hit-imoveis.mp4
mv_if SaveClip.App_AQN3VmUGg6fPnPQ68Yd7eWiFxZpRNee84aVHAdeWPQXe4kHSCENMTMas_xGRfGU6Zv82ILD7dYBET2ulIEF3t-PDyuZqiSkPaeM9IOo.mp4 _brutos/instagram/videos/v4-lancamento-renders-planta-antiga.mp4
mv_if SaveClip.App_AQOEbI9J1A3j-zy5Q4pR0i4VRHB15hMo7QqdK0vNDguWPPSbE8iNy3UyH0S4onWfrvk7QzSciRvODzKkBWSOYn-jdqNJogPsEFzQaF4.mp4 _brutos/instagram/videos/v5-concretagem-laje.mp4
mv_if SaveClip.App_AQOqwq8GWgm4MIFeqdsLlyx79WJtLQ_5MSlxOKhaxg0J-gMHHDZ27AJkBGj5544M51NcGk3fKxgU1ziD-ZZTGcdfHaF6xN5MPKFTsAQ.mp4 _brutos/instagram/videos/v6-primeira-laje.mp4
mv_if SaveClip.App_AQPkIoOqkrGLOI4tZ8j78nuPTBh9vG3afwVVRQHsQXRNH_JDP5tJdegagSiU2x0JhfRzTNvBmLIl262D8LgJFFcYnG-dNDQ33pZpVMo.mp4 _brutos/instagram/videos/v7-vigotas.mp4
mv_if "principal e fixado.mp4" _brutos/instagram/videos/v8-filme-oficial-essenza.mp4
mv_if snapinsta-1797616522037.mp4 _brutos/instagram/videos/v9-fundacao-sapatas.mp4

# kit
mkdir -p brand public docs
cp -R "$KIT/brand/." brand/
cp -R "$KIT/public/." public/
cp "$KIT/ELEVA_MAPA_MIDIA.md" "$KIT/ELEVA_PACOTE_PROMPTS_CODE.md" docs/ 2>/dev/null || true

echo "OK. Estrutura:"; find brand public docs _brutos -maxdepth 3 -type d | sort
echo "Próximo: abrir o Claude Code na raiz e colar o PROMPT 0 de docs/ELEVA_PACOTE_PROMPTS_CODE.md"
