
const fetch = require('node-fetch');

module.exports = async (req, res) => {
  const email = req.query.email;

  if (!email) {
    return res.status(400).json({ error: 'E-mail é obrigatório' });
  }

  const headers = {
    Authorization: 'Bearer $aact_hmlg_000MzkwODA2MWY2OGM3MWRlMDU2NWM3MzJlNzZmNGZhZGY6OjEyMjExZTVlLWIyYjktNDBhMi1hZWQ3LTk5NjM5MWZhNzVhMjo6JGFhY2hfZWM1YTU5MjgtYTVjOC00NmVkLTgyMGQtMDc1N2QzYjBkMjgy'
  };

  try {
    // Buscar o cliente pelo e-mail
    const customerResp = await fetch(`https://sandbox.asaas.com/api/v3/customers?email=${email}`, { headers });
    const customerData = await customerResp.json();

    if (!customerData.data || customerData.data.length === 0) {
      return res.status(404).json({ error: 'Cliente não encontrado' });
    }

    const customerId = customerData.data[0].id;

    // Buscar cobranças do cliente
    const paymentResp = await fetch(`https://sandbox.asaas.com/api/v3/payments?customer=${customerId}`, { headers });
    const paymentData = await paymentResp.json();

    const pagamento = paymentData.data[0];

    return res.status(200).json({
      nome: customerData.data[0].name,
      email: customerData.data[0].email,
      status: pagamento.status,
      vencimento: pagamento.dueDate,
      valor: pagamento.value,
      linkPagamento: pagamento.invoiceUrl,
      contrato: "https://seusite.com/contratos/cliente123.pdf"
    });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao buscar dados no Asaas' });
  }
};
