import { NextResponse } from "next/server";
import { pool } from "../../../lib/db";

export async function GET() {
  try {
    const resultado = await pool.query(
      "SELECT id_curso, tx_descricao FROM curso ORDER BY id_curso"
    );

    return NextResponse.json(resultado.rows);

  } catch (erro) {
    console.error("Erro ao consultar cursos:", erro);

    return NextResponse.json(
      { mensagem: "Erro ao consultar cursos." },
      { status: 500 }
    );
  }
}