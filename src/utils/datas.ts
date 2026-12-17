const MESES = [
  "jan", "fev", "mar", "abr", "mai", "jun",
  "jul", "ago", "set", "out", "nov", "dez",
];

/** Data no formato AAAA-MM-DD, usando o fuso do navegador (e não o UTC). */
export function dataLocalISO(data = new Date()) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

/** Soma dias a uma data AAAA-MM-DD. */
export function somarDias(data: string, dias: number) {
  const [ano, mes, dia] = data.split("-").map(Number);
  return dataLocalISO(new Date(ano, mes - 1, dia + dias));
}

/** Aceita AAAA-MM-DD ou uma data ISO completa e devolve AAAA-MM-DD. */
export function normalizarData(data: string) {
  if (!data) {
    return "";
  }

  const corresponde = data.match(/^(\d{4})-(\d{2})-(\d{2})/);

  if (corresponde) {
    return `${corresponde[1]}-${corresponde[2]}-${corresponde[3]}`;
  }

  const convertida = new Date(data);

  if (Number.isNaN(convertida.getTime())) {
    return "";
  }

  return dataLocalISO(convertida);
}

export function ehHoje(data: string, hoje = dataLocalISO()) {
  return normalizarData(data) === hoje;
}

export function ehFutura(data: string, hoje = dataLocalISO()) {
  const dataNormalizada = normalizarData(data);
  return dataNormalizada !== "" && dataNormalizada > hoje;
}

export function ehAtrasada(data: string, hoje = dataLocalISO()) {
  const dataNormalizada = normalizarData(data);
  return dataNormalizada !== "" && dataNormalizada < hoje;
}

/** Texto curto para o card: "Hoje", "Amanhã", "Ontem" ou "18 dez". */
export function formatarPrazo(data: string, hoje = dataLocalISO()) {
  const dataNormalizada = normalizarData(data);

  if (!dataNormalizada) {
    return "Sem prazo";
  }

  if (dataNormalizada === hoje) return "Hoje";
  if (dataNormalizada === somarDias(hoje, 1)) return "Amanhã";
  if (dataNormalizada === somarDias(hoje, -1)) return "Ontem";

  const [ano, mes, dia] = dataNormalizada.split("-").map(Number);
  const texto = `${dia} ${MESES[mes - 1]}`;

  return ano === Number(hoje.slice(0, 4)) ? texto : `${texto} ${ano}`;
}
