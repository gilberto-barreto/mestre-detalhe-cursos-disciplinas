import { NextResponse } from "next/server";
import { pool } from "../../../../lib/db";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const idCurso = Number(params.id);

    if (!Number.isSafeInteger(idCurso) || idCurso <= 0) {
      return NextResponse.json(
        { mensagem: "ID do curso inválido." },
        { status: 400 }
      );
    }

    const resultado = await pool.query(
      `SELECT
        id_disciplina,
        tx_sigla,
        tx_descricao,
        in_periodo,
        in_carga_horaria
       FROM disciplina
       WHERE id_curso = $1
       ORDER BY in_periodo, id_disciplina`,
      [idCurso]
    );

    return NextResponse.json(resultado.rows);
  } catch (erro) {
    console.error("Erro ao consultar disciplinas:", erro);

    return NextResponse.json(
      { mensagem: "Erro ao consultar disciplinas." },
      { status: 500 }
    );
  }
}