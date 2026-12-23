
"use client";

import { useEffect, useState } from "react";

type Curso = {
  id_curso: number;
  tx_descricao: string;
};

type Disciplina = {
  id_disciplina: number;
  tx_sigla: string;
  tx_descricao: string;
  in_periodo: number;
  in_carga_horaria: number;
};

export default function Home() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [cursoSelecionado, setCursoSelecionado] = useState("");
  const [disciplinas, setDisciplinas] = useState<Disciplina[]>([]);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  // Carrega a lista de cursos quando a página abre.
  useEffect(() => {
    async function carregarCursos() {
      try {
        const resposta = await fetch("/api/curso");

        if (!resposta.ok) {
          throw new Error("Erro ao consultar cursos.");
        }

        const dados: Curso[] = await resposta.json();
        setCursos(dados);
      } catch {
        setErro("Não foi possível carregar os cursos.");
      }
    }

    carregarCursos();
  }, []);

  // Carrega as disciplinas quando o curso selecionado muda.
  useEffect(() => {
    setDisciplinas([]);
    setErro("");

    if (!cursoSelecionado) {
      setCarregando(false);
      return;
    }

    const controlador = new AbortController();

    async function carregarDisciplinas() {
      setCarregando(true);

      try {
        const resposta = await fetch(
          `/api/disciplinas_por_curso/${cursoSelecionado}`,
          { signal: controlador.signal }
        );

        if (!resposta.ok) {
          throw new Error("Erro ao consultar disciplinas.");
        }

        const dados: Disciplina[] = await resposta.json();

        if (!controlador.signal.aborted) {
          setDisciplinas(dados);
        }
      } catch {
        if (!controlador.signal.aborted) {
          setErro("Não foi possível carregar as disciplinas.");
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCarregando(false);
        }
      }
    }

    carregarDisciplinas();

    return () => controlador.abort();
  }, [cursoSelecionado]);

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl rounded bg-white p-6 shadow text-gray-900">
        <h1 className="mb-6 text-2xl font-bold">
          Cursos e Disciplinas
        </h1>

        <label htmlFor="curso" className="mb-2 block">
          Selecione um curso:
        </label>

        <select
          id="curso"
          className="w-full rounded border p-3 bg-white text-black"
          value={cursoSelecionado}
          onChange={(e) => setCursoSelecionado(e.target.value)}
        >
          <option value="">-- SELECIONE --</option>

          {cursos.map((curso) => (
            <option key={curso.id_curso} value={curso.id_curso}>
              {curso.tx_descricao}
            </option>
          ))}
        </select>


        {erro && (
          <p className="mt-4 text-red-600">{erro}</p>
        )}

        <h2 className="mb-4 mt-8 text-xl font-bold">
          Disciplinas do Curso
        </h2>

        {!cursoSelecionado ? (
          <p>Nenhum curso selecionado.</p>
        ) : carregando ? (
          <p>Carregando disciplinas...</p>
        ) : disciplinas.length === 0 ? (
          <p>Nenhuma disciplina encontrada.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border">
              <thead className="bg-gray-200">
                <tr>
                  <th className="border p-2">ID</th>
                  <th className="border p-2">Sigla</th>
                  <th className="border p-2">Disciplina</th>
                  <th className="border p-2">Período</th>
                  <th className="border p-2">Carga horária</th>
                </tr>
              </thead>

              <tbody>
                {disciplinas.map((disciplina) => (
                  <tr key={disciplina.id_disciplina}>
                    <td className="border p-2">
                      {disciplina.id_disciplina}
                    </td>
                    <td className="border p-2">
                      {disciplina.tx_sigla}
                    </td>
                    <td className="border p-2">
                      {disciplina.tx_descricao}
                    </td>
                    <td className="border p-2 text-center">
                      {disciplina.in_periodo}
                    </td>
                    <td className="border p-2 text-center">
                      {disciplina.in_carga_horaria} h
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}