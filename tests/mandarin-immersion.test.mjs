import test from 'node:test';
import assert from 'node:assert/strict';
import {mandarinDefinition,immersionDefinitionIds} from '../src/mandarin/immersion.mjs';
import {wordById} from '../src/mandarin/learning.mjs';
test('65 authored Mandarin definitions reference existing vocabulary and unknown IDs fall back',()=>{assert.equal(immersionDefinitionIds.length,65);assert.equal(new Set(immersionDefinitionIds).size,65);for(const id of immersionDefinitionIds){assert.ok(wordById(id));assert.match(mandarinDefinition(id),/\p{Script=Han}/u);}assert.equal(mandarinDefinition('__unknown__'),null);assert.equal(mandarinDefinition('toString'),null);});
