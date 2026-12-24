---
'@jsekulowicz/ds-components': patch
---

In forced colors mode (Windows high contrast), `ds-bar-chart`, `ds-pie-chart`, `ds-heatmap-calendar` and `ds-share-bar` now keep the colors that tell their values apart, `ds-progress-bar` shows its filled part, and the labels of the bar chart and the heatmap use the text color of that mode. Before, legend colors, the whole share bar and the progress fill blended into the background.
