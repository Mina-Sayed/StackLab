const {test} = require('node:test')
const assert = require('node:assert/strict')
const {readFileSync} = require('node:fs')
const {join} = require('node:path')
const scripts = ['tickets','data','journey'].map(name =>
  readFileSync(join(__dirname,'..','public',name+'.js'),'utf8'))
const {jobs,labs,events,specs} = new Function(
  scripts.join('\n')+'\nreturn {jobs,labs,events,specs}'
)()

jobs.forEach((job,i) => {
  const [team] = job
  const starter = new Function('input',job[8])
  const solution = new Function('input',job[9])
  const cases = job[10]
  test(team+' reproduces the incident', () => {
    assert.equal(events[i].length, job[5].split('\n').length)
    assert.equal(specs[i].length, 3)
    assert.ok(cases.some(([input,expected]) =>
      JSON.stringify(starter(structuredClone(input))) !== JSON.stringify(expected)))
  })
  cases.forEach(([input,expected],k) => {
    test(team+' regression '+(k+1), () => {
      assert.deepEqual(solution(structuredClone(input)),expected)
    })
  })
})
labs.forEach(lab => {
  test(lab[0]+' default lab and target', () => {
    const n=lab[10], simulate=lab[14], goal=lab[16]
    assert.equal(goal(n,0,simulate(n,0)),false)
    assert.equal(goal(n,1,simulate(n,1)),true)
  })
})
