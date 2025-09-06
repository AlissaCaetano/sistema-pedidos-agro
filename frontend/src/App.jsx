import React, { useState } from 'react'

export default function App() {
  const [itens, setItens] = useState([{ produto: 'Sementes', quantidade: 10 }])
  const [fornecedor, setFornecedor] = useState('Fornecedor A')

  const addItem = () => setItens([...itens, { produto: '', quantidade: 1 }])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const pedido = { itens, fornecedor }
    const resp = await fetch('http://localhost:3000/api/pedidos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pedido)
    })
    const data = await resp.json()
    alert('Pedido enviado! ID: ' + data.id)
  }

  return (
    <div style={{ maxWidth: 800, margin: '40px auto', padding: 16 }}>
      <h1>Sistema Agro – Emissão de Pedido</h1>
      <form onSubmit={handleSubmit}>
        <label>Fornecedor</label>
        <input value={fornecedor} onChange={e => setFornecedor(e.target.value)} style={{ display: 'block', marginBottom: 12 }}/>

        <h3>Itens</h3>
        {itens.map((it, idx) => (
          <div key={idx} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
            <input placeholder="Produto" value={it.produto}
              onChange={e => { const cp=[...itens]; cp[idx].produto=e.target.value; setItens(cp) }} />
            <input type="number" min="1" placeholder="Qtd" value={it.quantidade}
              onChange={e => { const cp=[...itens]; cp[idx].quantidade=parseInt(e.target.value||1); setItens(cp) }} />
          </div>
        ))}
        <button type="button" onClick={addItem}>+ Adicionar item</button>
        <br/><br/>
        <button type="submit">Enviar Pedido</button>
      </form>
    </div>
  )
}
