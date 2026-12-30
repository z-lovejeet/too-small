import { expect, test } from 'vitest'
import { hazards } from '../../src/core/hazards'
test('every size-independent warning links to its source',()=>{
 expect(Object.keys(hazards)).toEqual(['Battery','Magnet','Balloon','Water beads','Food'])
 for(const warning of Object.values(hazards)) expect(new URL(warning.url).protocol).toBe('https:')
})
