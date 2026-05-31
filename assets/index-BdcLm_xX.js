(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[`INNER JOIN`,`LEFT JOIN`,`RIGHT JOIN`,`FULL OUTER JOIN`],t=[{id:1,nome:`Ana`,turmaId:101},{id:2,nome:`Bruno`,turmaId:102},{id:3,nome:`Caio`,turmaId:103},{id:4,nome:`Dora`,turmaId:104}],n=[{turmaId:101,turma:`SQL Básico`,instrutor:`Lia`},{turmaId:102,turma:`Node.js`,instrutor:`Ravi`},{turmaId:105,turma:`Power BI`,instrutor:`Joana`}],r=new Map(n.map(e=>[e.turmaId,e])),i=new Map(t.map(e=>[e.turmaId,e])),a=[],o=[];for(let e of t){let t=r.get(e.turmaId);if(t){a.push({id:`match-${e.id}-${t.turmaId}`,key:e.turmaId,left:e,right:t,origin:`match`});continue}o.push({id:`left-${e.id}`,key:e.turmaId,left:e,right:null,origin:`left-only`})}var s=[];for(let e of n)i.has(e.turmaId)||s.push({id:`right-${e.turmaId}`,key:e.turmaId,left:null,right:e,origin:`right-only`});var c=new Map,l=new Map;t.forEach((e,t)=>{c.set(e.id,t)}),n.forEach((e,t)=>{l.set(e.turmaId,t)});var u=t.flatMap((e,t)=>n.map((n,r)=>({left:e,right:n,leftIndex:t,rightIndex:r,isMatch:e.turmaId===n.turmaId}))),d={"INNER JOIN":`Mantém apenas linhas com chave igual nas duas tabelas (interseção).`,"LEFT JOIN":`Mantém tudo da tabela A e completa com dados da tabela B quando existe correspondência.`,"RIGHT JOIN":`Mantém tudo da tabela B e completa com dados da tabela A quando existe correspondência.`,"FULL OUTER JOIN":`Combina tudo: correspondências, linhas só da tabela A e linhas só da tabela B.`},f={match:`MATCH`,"left-only":`LEFT ONLY`,"right-only":`RIGHT ONLY`};function p(e){let r=e===`LEFT JOIN`||e===`FULL OUTER JOIN`,i=e===`RIGHT JOIN`||e===`FULL OUTER JOIN`,f=[...a,...r?o:[],...i?s:[]],p=new Map;f.forEach((e,t)=>{p.set(e.id,t)});let m=new Set,h=[{title:`Preparação`,description:`Cursor pronto para varrer ${t.length} × ${n.length} = ${u.length} comparações. ${d[e]}`,highlightKeys:[],revealRows:[],activeLeftIndex:null,activeRightIndex:null,cursor:null}];return u.forEach((e,t)=>{let n=[];if(e.isMatch){let t=`match-${e.left.id}-${e.right.turmaId}`,r=p.get(t);r!==void 0&&!m.has(r)&&(n.push(r),m.add(r))}h.push({title:`Varredura M×N ${t+1}/${u.length}`,description:e.isMatch?`Comparando A${e.leftIndex+1} com B${e.rightIndex+1}: turma_id ${e.left.turmaId} = ${e.right.turmaId}, então a linha entra no resultado.`:`Comparando A${e.leftIndex+1} com B${e.rightIndex+1}: turma_id ${e.left.turmaId} ≠ ${e.right.turmaId}, então nada entra neste passo.`,highlightKeys:[e.left.turmaId,e.right.turmaId],revealRows:n,activeLeftIndex:e.leftIndex,activeRightIndex:e.rightIndex,cursor:{leftIndex:e.leftIndex,rightIndex:e.rightIndex}})}),r&&o.forEach(e=>{let t=p.get(e.id),n=[];t!==void 0&&!m.has(t)&&(n.push(t),m.add(t));let r=e.left?.id,i=r===void 0?null:c.get(r)??null;h.push({title:`Inclusão LEFT ONLY`,description:`A linha da tabela A com turma_id ${e.key} não encontrou correspondência na tabela B e entra com NULL nas colunas de B.`,highlightKeys:[e.key],revealRows:n,activeLeftIndex:i,activeRightIndex:null,cursor:null})}),i&&s.forEach(e=>{let t=p.get(e.id),n=[];t!==void 0&&!m.has(t)&&(n.push(t),m.add(t));let r=e.right?.turmaId,i=r===void 0?null:l.get(r)??null;h.push({title:`Inclusão RIGHT ONLY`,description:`A linha da tabela B com turma_id ${e.key} não encontrou correspondência na tabela A e entra com NULL nas colunas de A.`,highlightKeys:[e.key],revealRows:n,activeLeftIndex:null,activeRightIndex:i,cursor:null})}),f.length===0&&h.push({title:`Sem linhas retornadas`,description:`Nenhuma linha atende à regra do ${e}.`,highlightKeys:[],revealRows:[],activeLeftIndex:null,activeRightIndex:null,cursor:null}),h.push({title:`Resultado concluído`,description:`${e} finalizado com ${f.length} linha(s) no resultado.`,highlightKeys:[],revealRows:[],activeLeftIndex:null,activeRightIndex:null,cursor:null}),{join:e,resultRows:f,steps:h}}var m={"INNER JOIN":p(`INNER JOIN`),"LEFT JOIN":p(`LEFT JOIN`),"RIGHT JOIN":p(`RIGHT JOIN`),"FULL OUTER JOIN":p(`FULL OUTER JOIN`)},h=`INNER JOIN`,g=0,_=document.querySelector(`#app`);if(!_)throw Error(`Elemento #app nao encontrado.`);var v=_;function y(e,t){let n=new Set;for(let r=0;r<=t;r+=1){let t=e.steps[r];for(let e of t.revealRows)n.add(e)}return n}function b(e){return e===null?`<span class="null-pill">NULL</span>`:String(e)}function x(e){return`
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>id_aluno</th>
            <th>nome</th>
            <th>turma_id</th>
          </tr>
        </thead>
        <tbody>
          ${t.map((t,n)=>{let i=[`source-row`];return e===n&&i.push(`is-cursor-row`),i.push(r.has(t.turmaId)?`status-match`:`status-left-only`),`
        <tr class="${i.join(` `)}">
          <td>${t.id}</td>
          <td>${t.nome}</td>
          <td>${t.turmaId}</td>
        </tr>
      `}).join(``)}
        </tbody>
      </table>
    </div>
  `}function S(e){return`
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>turma_id</th>
            <th>turma</th>
            <th>instrutor</th>
          </tr>
        </thead>
        <tbody>
          ${n.map((t,n)=>{let r=[`source-row`];return e===n&&r.push(`is-cursor-row`),r.push(i.has(t.turmaId)?`status-match`:`status-right-only`),`
        <tr class="${r.join(` `)}">
          <td>${t.turmaId}</td>
          <td>${t.turma}</td>
          <td>${t.instrutor}</td>
        </tr>
      `}).join(``)}
        </tbody>
      </table>
    </div>
  `}function C(e,t,n){let r=e.resultRows.map((e,r)=>{if(!t.has(r))return``;let i=[`result-row`,`source-${e.origin}`];return n.has(r)&&i.push(`is-new`),`
        <tr class="${i.join(` `)}">
          <td>${b(e.left?.id??null)}</td>
          <td>${b(e.left?.nome??null)}</td>
          <td>${b(e.left?.turmaId??null)}</td>
          <td>${b(e.right?.turmaId??null)}</td>
          <td>${b(e.right?.turma??null)}</td>
          <td><span class="tag tag-${e.origin}">${f[e.origin]}</span></td>
        </tr>
      `}).join(``);return`
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>id_aluno</th>
            <th>nome</th>
            <th>A.turma_id</th>
            <th>B.turma_id</th>
            <th>turma</th>
            <th>origem</th>
          </tr>
        </thead>
        <tbody>
          ${r.trim().length===0?`
        <tr>
          <td colspan="6" class="empty-state">Clique em "Proximo passo" para animar o resultado.</td>
        </tr>
      `:r}
        </tbody>
      </table>
    </div>
  `}function w(){let t=m[h],n=t.steps[g],r=y(t,g),i=new Set(n.revealRows),a=g<t.steps.length-1?`Próximo passo`:`Reiniciar animação`;v.innerHTML=`
    <div class="shell">
      <section class="control-panel">
        <div class="control-row">
          <div class="join-switch" role="tablist" aria-label="Tipos de join">
            ${e.map(e=>`<button class="${e===h?`is-active`:``}" data-join="${e}" role="tab" aria-selected="${e===h}">${e}</button>`).join(``)}
          </div>

          <button id="step-button" class="step-btn" type="button">${a}</button>
        </div>
      </section>

      <section class="query-card">
        <p class="query-label">Query</p>
        <pre class="sql"><code>SELECT
  a.id_aluno,
  a.nome,
  a.turma_id,
  b.turma,
  b.instrutor
FROM alunos a
${h} turmas b
ON a.turma_id = b.turma_id;</code></pre>
      </section>

      <section class="source-grid">
        <article class="table-card">
          <div class="section-heading">
            <h2>Tabela A: alunos</h2>
          </div>
          ${x(n.activeLeftIndex)}
        </article>

        <article class="table-card">
          <div class="section-heading">
            <h2>Tabela B: turmas</h2>
          </div>
          ${S(n.activeRightIndex)}
        </article>
      </section>

      <article class="table-card result-card">
        <div class="section-heading">
          <h2>Resultado do ${t.join}</h2>
        </div>
        ${C(t,r,i)}
      </article>
    </div>
  `,v.querySelector(`#step-button`)?.addEventListener(`click`,()=>{g<t.steps.length-1?g+=1:g=0,w()}),v.querySelectorAll(`[data-join]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.join;!t||t===h||(h=t,g=0,w())})})}w();