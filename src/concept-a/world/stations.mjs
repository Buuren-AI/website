/* Camerastandpunten. p = plek, yaw/pitch in graden, sx/sy = verschuiving van het beeld (zoals een shiftlens: lijnen blijven recht),
   zone = zonstand uit scene.mjs, f en r = midden en straal van het gebied met schaduw, via = tussenpunten op de route ernaartoe,
   ball = plek van de bol, tall = aanpassing voor een staand scherm. */
export const STATIONS = {
  begin: { p: [-16, 2.3, 20], yaw: -30, fov: 40, sx: .34, sy: -.36, zone: 0, f: [0, 2, 4], r: 27, ball: [-1.8, .9, 6.5], tall: { p: [0, 2.6, 31], yaw: 0, fov: 62, sx: 0, sy: .17 } },
  ontdek: { p: [0, 3.2, 31], yaw: 0, fov: 40, sx: .5, sy: .24, zone: 0, f: [0, 2, 4], r: 27, ball: [6.6, .9, 5], tall: { p: [0, 3, 31], yaw: 0, fov: 62, sx: 0, sy: .08 } },
  politiek: { p: [-5.6, 2.2, -31], yaw: -66, fov: 50, sx: .5, sy: .22, zone: 1, f: [0, 3, -41], r: 22, ball: [3.6, .9, -37], via: [{ p: [0, 2.5, 0], yaw: 0 }, { p: [0, 2.4, -25], yaw: -8 }], tall: { p: [-6.4, 2.6, -40.5], yaw: -90, fov: 66, sx: 0, sy: .26 } },
  markten: { p: [-2, 2.4, -62], yaw: 0, fov: 48, sx: .34, sy: -.46, zone: 2, f: [0, 3, -82], r: 27, ball: [-13, .5, -76], via: [{ p: [-3.2, 2.3, -55], yaw: -4 }], tall: { p: [0, 3, -60.5], yaw: 0, fov: 76, sx: 0, sy: -.04 } },
  advies: { p: [8.5, 2.4, -90], yaw: -14, fov: 46, sx: .36, sy: -.36, zone: 2, f: [10, 4, -106], r: 25, ball: [11.4, 2.5, -107], via: [{ p: [3.8, 2.6, -84], yaw: -8 }], tall: { p: [11, 2.6, -88], yaw: -3, fov: 54, sx: 0, sy: -.2 } },
  besluit: { p: [6.5, 7.8, -126], yaw: -9, fov: 46, sx: .2, sy: -.34, zone: 3, f: [12, 8, -136], r: 22, ball: [9.2, 6.9, -134], via: [{ p: [12, 7.4, -112], yaw: -4 }], tall: { p: [11, 8, -121], yaw: 0, fov: 60, sx: 0, sy: -.18 } },
  patio: { p: [13, 2.3, -21.5], yaw: 156, fov: 48, sx: .4, sy: -.34, zone: 0, f: [0, 2, -4], r: 27, ball: [-6, .9, -9], tall: { p: [2, 2.6, -22], yaw: 172, fov: 62, sx: 0, sy: -.2 } },
  zuil: { p: [-15, 1.5, -70], yaw: -42, fov: 40, sx: .6, sy: -.4, zone: 2, f: [0, 3, -82], r: 27, ball: [-6, .5, -78], tall: { p: [-13, 1.6, -66], yaw: -30, fov: 58, sx: 0, sy: -.25 } },
  bank: { p: [-22, 1.7, 9], yaw: -52, fov: 42, sx: .16, sy: -.36, zone: 0, f: [0, 2, 4], r: 27, ball: [-14.5, 1.45, 2.15], tall: { p: [-21, 1.9, 13], yaw: -22, fov: 56, sx: 0, sy: -.1 } }
};
