import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const workflow=readFileSync(new URL('../.github/workflows/trinity-rebuild-cloud.yml', import.meta.url),'utf8');
const verify=workflow.slice(0,workflow.indexOf('      - name: Upload versions without deploying'));
const upload=workflow.slice(verify.length);
test('exact source identity gate permits only these two exact owner repositories before fetch',()=>{
  const command=verify.match(/          case "\$GITHUB_REPOSITORY" in\n[\s\S]*?          esac/)[0];
  for(const [repo,expected] of [['trinitytetrakis-sys/Trinity-Antigravity1',0],['uscolective-byte/Trinity-antigravity',0],['trinitytetrakis-sys/Trinity-Antigravity',1],['untrusted/Trinity-Antigravity1',1],['',1]]){
    const result=spawnSync('bash',['-c',command],{env:{...process.env,GITHUB_REPOSITORY:repo}});
    assert.equal(result.status,expected,repo);
  }
  assert.ok(verify.includes('[[ "$GITHUB_SHA" =~ ^[0-9a-f]{40}$ ]]'));
  assert.ok(verify.includes('test "$(git rev-parse HEAD)" = "$GITHUB_SHA"'));
  assert.ok(!verify.includes('versions upload'));
});
test('new source cannot upload Worker versions; existing old exact owner and manual SHA gate intact',()=>{
  assert.ok(upload.includes("if: github.event_name == 'workflow_dispatch' && github.repository == 'uscolective-byte/Trinity-antigravity'"));
  for(const gate of ['test "$GITHUB_REPOSITORY" = uscolective-byte/Trinity-antigravity','test "$GITHUB_REF" = refs/heads/main','test "$GITHUB_ACTOR" = uscolective-byte','test "$GITHUB_TRIGGERING_ACTOR" = "$GITHUB_ACTOR"','test "$EXPECTED_SHA" = "$GITHUB_SHA"']) assert.ok(upload.includes(gate));
  assert.ok(!upload.includes('trinitytetrakis-sys/Trinity-Antigravity1'));
});
