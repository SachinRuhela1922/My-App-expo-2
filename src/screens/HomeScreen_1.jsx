import React from 'react';
import CanvasView from '../canvas/CanvasView';

const DATA = {
  "width": 360,
  "height": 720,
  "background": "#FFFFFF",
  "elements": [
    {
      "x": 0,
      "y": 0,
      "w": 360,
      "h": 64,
      "z": 1,
      "r": 0,
      "opacity": 1,
      "radius": 0,
      "border": null,
      "shadow": {
        "x": 0,
        "y": 4,
        "blur": 16
      },
      "padding": [
        0,
        0,
        0,
        0
      ],
      "fill": "#2563EB",
      "gradient": null,
      "image": null,
      "fit": "cover",
      "center": false,
      "font": {
        "size": 15,
        "weight": 400,
        "color": "#0F172A",
        "align": "left",
        "lineHeight": 1.3,
        "letterSpacing": 0,
        "italic": false,
        "transform": "none",
        "decoration": "none",
        "family": "default"
      },
      "action": null,
      "content": null,
      "widget": false
    },
    {
      "x": 16,
      "y": 20,
      "w": 240,
      "h": 25,
      "z": 2,
      "r": 0,
      "opacity": 1,
      "radius": 0,
      "border": null,
      "shadow": null,
      "padding": [
        0,
        0,
        0,
        0
      ],
      "fill": null,
      "gradient": null,
      "image": null,
      "fit": "cover",
      "center": false,
      "font": {
        "size": 18,
        "weight": 700,
        "color": "#FFFFFF",
        "align": "left",
        "lineHeight": 1.3,
        "letterSpacing": 0,
        "italic": false,
        "transform": "none",
        "decoration": "none",
        "family": "default"
      },
      "action": null,
      "content": {
        "kind": "text",
        "text": "My App"
      },
      "widget": false
    }
  ]
};
const IMAGES = {

};

export default function HomeScreen_1(props) {
  return <CanvasView data={DATA} images={IMAGES} {...props} />;
}
