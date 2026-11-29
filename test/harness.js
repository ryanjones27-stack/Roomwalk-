// Test harness: exposes the app's modules and the synthetic room to Playwright.
import { Stage } from '../src/stage.js';
import { EditorView } from '../src/editorView.js';
import { WalkView, buildRoomMeshes, constrainToRoom } from '../src/walkView.js';
import * as room from '../src/room.js';
import * as geom from '../src/geom.js';
import * as panoLib from '../src/pano.js';
import * as exporters from '../src/exporters.js';
import * as plans from '../src/plans.js';
import * as zip from '../src/zip.js';
import * as synth from './synth.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

window.RW = { Stage, EditorView, WalkView, buildRoomMeshes, constrainToRoom, room, geom, panoLib, exporters, plans, zip, synth, THREE, GLTFLoader };
window.RW_READY = true;
