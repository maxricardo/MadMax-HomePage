
menunum=0;menus=new Array();_d=document;function addmenu(){menunum++;menus[menunum]=menu;}function dumpmenus(){mt="<script language=javascript>";for(a=1;a<menus.length;a++){mt+=" menu"+a+"=menus["+a+"];"}mt+="<\/script>";_d.write(mt)}

// Editable properties START here

effect = "Fade(duration=0.2);Alpha(style=0,opacity=80);Shadow(color='#777777', Direction=135, Strength=5)"

timegap=500				// The time delay for menus to remain visible
followspeed=5				// Follow Scrolling speed
followrate=40				// Follow Scrolling Rate
suboffset_top=10;			// Sub menu offset Top position
suboffset_left=10;			// Sub menu offset Left position

plain_style=[				// Menu Properties Array
"492525",				// Off Font Color
"FFCC00",				// Menu Back Color
"FFFFFF",				// On Font Color
"6B288C",				// On Back Color
"FFFFFF",				// Border Color
10,					// Font Size
"normal",				// Font Style
"bold",					// Font Weight
"Verdana, Arial, Tahoma, Helvetica",	// Font
4,					// Padding
"scripts/imagens/submenu.gif"		// Sub Menu Image
,					// 3D Border & Separator
,"66CCFF"				// 3D High Color
,"000099"				// 3D Low Color
]

addmenu(menu=[				// This is the array that contains your menu properties and details
"simplemenu1",				// Menu items Name
95,					// Top
155,					// left
0,					// Width
0,					// Border Width
,					// Screen Position - here you can use "center;left;right;middle;top;bottom"
plain_style,				// Properties Array - this is set higher up, as above
1,					// Always Visible - allows the menu item to be visible at all time
"center",				// Alignment - sets the menu elements alignment, HTML values are valid here for example: left, right or center
,					// Filter - Text variable for setting transitional effects on menu activation
,					// Follow Scrolling - Tells the menu item to follow the user down the screen
1, 					// Horizontal Menu - Tells the menu to be horizontal instead of top to bottom style
,					// Keep Alive - Keeps the menu visible until the user moves over another menu or clicks elsewhere on the page
,					// Position of sub image left:center:right:middle:top:bottom
,					// Show an image on top menu bars indicating a sub menu exists below
,					// Reserved for future use
,					// Reserved for future use
,					// Reserved for future use
,
,
,
,"Administração de Empresas","show-menu=AdmEmp",,,1	// "Description Text", "URL", "Alternate URL", "Status", "Separator Bar"
,"Ciências da Computação","show-menu=suprimentos",,"",1
,"Metodologias e Padrões","show-menu=componentes",,"",1
])

addmenu(menu=["AdmEmp",,,180,1,"",plain_style,,"left",effect,,,,,,,,,,,,
,"Essenciais", "show-menu=AdmEmpEss",,,0
,"Finanças", "show-menu=AdmEmpFin",,,0
,"Humanas", "show-menu=AdmEmpHum",,,0
,"Jurídico", "show-menu=AdmEmpJur",,,0
,"Técnicas de Administração", "show-menu=AdmEmpTec",,,0
])

addmenu(menu=["AdmEmpEss",,,180,1,"",plain_style,,"left",effect,,,,,,,,,,,,
,"Teoria Geral da Administração", "show-menu=TGA",,,0
,"Português", "show-menu=Portugues",,,0
,"Matemática", "show-menu=Matematica",,,0
,"Informática", "show-menu=Informatica",,,0
,"Metodologia Científica", "show-menu=MetodCientifica",,,0
])

	addmenu(menu=["TGA",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Abordagem Contingêncial da Administração", "downloads/Curso_de_Administracao_de_Empresas/Teoria_Geral_da_Administracao/Aulas/Abordagem_Contingencial_da_Administracao.doc",,,0
	,"Administração por Objetivos", "downloads/Curso_de_Administracao_de_Empresas/Teoria_Geral_da_Administracao/Aulas/Administracao_por_Objetivos.doc",,,0
	,"Delegação, Conflitos e Coordenação", "downloads/Curso_de_Administracao_de_Empresas/Teoria_Geral_da_Administracao/Aulas/Delegacao,_Conflitos_e_Coordenacao.doc",,,0
	,"Departamentalização", "downloads/Curso_de_Administracao_de_Empresas/Teoria_Geral_da_Administracao/Aulas/Departamentalizacao.doc",,,0
	,"Desenvolvimento Organizacional", "downloads/Curso_de_Administracao_de_Empresas/Teoria_Geral_da_Administracao/Aulas/Desenvolvimento_Organizacional.doc",,,0
	,"Escolas de Pensamento", "downloads/Curso_de_Administracao_de_Empresas/Teoria_Geral_da_Administracao/Aulas/Escolas_de_Pensamento.doc",,,0
	,"Gerentes", "downloads/Curso_de_Administracao_de_Empresas/Teoria_Geral_da_Administracao/Aulas/Gerentes.doc",,,0
	,"Introducao_a_Administracao", "downloads/Curso_de_Administracao_de_Empresas/Teoria_Geral_da_Administracao/Aulas/Introducao_a_Administracao.doc",,,0
	,"Paradigma", "downloads/Curso_de_Administracao_de_Empresas/Teoria_Geral_da_Administracao/Aulas/Paradigma.doc",,,0
	,"Perigos da Administração por Objetivos", "downloads/Curso_de_Administracao_de_Empresas/Teoria_Geral_da_Administracao/Aulas/Perigos_da_Administracao_por_Objetivos.doc",,,0
	,"Pioneirismo", "downloads/Curso_de_Administracao_de_Empresas/Teoria_Geral_da_Administracao/Aulas/Pioneirismo.doc",,,0
	,"Processo Decisório", "downloads/Curso_de_Administracao_de_Empresas/Teoria_Geral_da_Administracao/Aulas/Processo_Decisorio.doc",,,0
	,"Resumo dos Capitulos", "downloads/Curso_de_Administracao_de_Empresas/Teoria_Geral_da_Administracao/Aulas/Resumo_dos_Capitulos.doc",,,0
	,"Teoria Behaviorista", "downloads/Curso_de_Administracao_de_Empresas/Teoria_Geral_da_Administracao/Aulas/Teoria_Behaviorista.doc",,,0
	,"Teoria da Liderança Situacional", "downloads/Curso_de_Administracao_de_Empresas/Teoria_Geral_da_Administracao/Aulas/Teoria_da_Lideranca_Situacional.doc",,,0
	,"Tipos de Planejamentos", "downloads/Curso_de_Administracao_de_Empresas/Teoria_Geral_da_Administracao/Aulas/Tipos_de_Planejamentos.doc",,,0
	])

	addmenu(menu=["Portugues",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"A ditadura e a democracia caminham juntas", "downloads/Curso_de_Administracao_de_Empresas/Portugues/Aulas/A_ditadura_e_a_democracia_caminham_juntas.doc",,,0
	,"Mala Direta", "downloads/Curso_de_Administracao_de_Empresas/Portugues/Aulas/Mala_Direta.doc",,,0
	,"Brasil Digital (Reportagem)", "downloads/Curso_de_Administracao_de_Empresas/Portugues/Aulas/Brasil_Digital.zip",,,0
	])

	addmenu(menu=["Matematica",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Aplicações Financeiras", "downloads/Curso_de_Administracao_de_Empresas/Matematica/Aulas/Aplicacoes_Financeiras.doc",,,0
	,"Aplicações Financeiras II", "downloads/Curso_de_Administracao_de_Empresas/Matematica/Aulas/Aplicacoes_Financeiras_II.doc",,,0
	,"Produto Cartesiano, Conjuntos, Sub-Conjuntos e Relações", "downloads/Curso_de_Administracao_de_Empresas/Matematica/Aulas/Produto_Cartesiano,_Conjuntos,_Sub-Conjuntos_e_Relacoes.doc",,,0
	,"Seno, Coseno, Tangente, Coeficiente Angular e Linear", "downloads/Curso_de_Administracao_de_Empresas/Matematica/Aulas/Seno,_Coseno,_Tangente,_Coeficiente_Angular_e_Linear.doc",,,0
	,"Revisão", "downloads/Curso_de_Administracao_de_Empresas/Matematica/Aulas/Revisao.doc",,,0
	])

	addmenu(menu=["Informatica",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"História da Informatica", "downloads/Curso_de_Administracao_de_Empresas/Informatica/Aulas/Historia.doc",,,0
	])

	addmenu(menu=["MetodCientifica",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Monografia - Internet - A_Nova Economia", "downloads/Curso_de_Administracao_de_Empresas/Metodologia_Cientifica/Aulas/Monografia_-_Internet_-_A_Nova_Economia.doc",,,0
	,"Projeto - Internet - A Nova Economia", "downloads/Curso_de_Administracao_de_Empresas/Metodologia_Cientifica/Aulas/Projeto_-_Internet_-_A_Nova_Economia.doc",,,0
	])

addmenu(menu=["AdmEmpFin",,,180,1,"",plain_style,,"left",effect,,,,,,,,,,,,
,"Contabilidade", "show-menu=Cont",,,0
,"Contabilidade Gerencial", "show-menu=ContGer",,,0
,"Análise de Demonstrações Financeiras", "show-menu=AnDemFin",,,0
,"Custos", "show-menu=Custos",,,0
,"Matemática Financeira", "show-menu=MatFin",,,0
,"Orçamentária", "show-menu=Orc",,,0
,"Administração Financeira", "show-menu=AdmFin",,,0
])

	addmenu(menu=["AdmFin",,,180,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Parte I", "show-menu=AdmFinI",,,0
	,"Parte II", "show-menu=AdmFinII",,,0
	])

		addmenu(menu=["AdmFinI",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
		,"Títulos e Payback", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Titulos_e_Payback.xls",,,0
		,"Avaliação de Títulos", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Avaliacao_de_Titulos.xls",,,0
		,"Taxas de Retorno de Títulos", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Taxas_de_Retorno_de_Titulos.xls",,,0
		,"Avaliação de Ações Ordinárias", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Avaliacao_de_Acoes_Ordinarias.xls",,,0
		,"Custo do Capital", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Custo_do_Capital_1.xls",,,0
		,"Eficácia Marginal do Capital I", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Custo_do_Capital_2.xls",,,0
		,"Eficácia Marginal do Capital II", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Custo_do_Capital_3.xls",,,0
		])

		addmenu(menu=["AdmFinII",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
		,"Termos Financeiros", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Termos_Financeiros.doc",,,0
		,"Risco e Orçamento de Capital", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Apresentacoes/Cap_12_-_Risco_e_Orcamento_de_Capital.ppt",,,0
		,"Fluxos de Caixas e Valor Residual Liquido", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Fluxos_de_Caixas_e_Valor_Residual_Liquido.xls",,,0
		,"Projetos - Análise de Novos Projetos", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Projetos_-_Analise_de_novos_projetos.xls",,,0
		,"Projetos - Análise de Reposicao", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Projetos_-_Analise_de_reposicao.xls",,,0
		,"Projetos - Comparação com vidas úteis diferentes", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Projetos_-_Comparacao_com_vidas_uteis_diferentes.xls",,,0
		,"Análise de Risco e Opções Reais", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Apresentacoes/Cap_13_-_Analise_de_Risco_e_Opcoes_Reais.ppt",,,0
		,"Risco Isolado", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Risco_Isolado.xls",,,0
		,"Probabilidade de Riscos", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Probabilidade_de_Riscos.xls",,,0
		,"Opções Reais", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Opcoes_Reais.xls",,,0
		,"EVA e MVA", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Apresentacoes/Cap_15_-_EVA_e_MVA.ppt",,,0
		,"Cálculo de EVA e MVA", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/EVA_e_MVA.xls",,,0
		,"Decisões de Estrutura de Capital - Básico", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Apresentacoes/Cap_15_-_Decisoes_de_Estrutura_de_Capital_-_Basico.ppt",,,0
		,"Grau de Alavancagem e Risco do Negócio", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Grau_de_Alavancagem_e_Risco_do_Negocio.xls",,,0
		,"Política Dividendos", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Apresentacoes/Cap_17_-_Politica_Dividendos.ppt",,,0
		,"Exemplos de Política Dividendos", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Politica_de_Dividendos.xls",,,0
		,"Planejamento Financeiro de Longo Prazo", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Apresentacoes/Cap_14_-_Planejamento_Financeiro_de_Longo_Prazo.ppt",,,0
		,"Planejamento Financeiro", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Planejamento_Financeiro.xls",,,0
		,"Fusões", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Apresentacoes/Cap_26_-_Fusoes.ppt",,,0
		,"Planejamento de Fusões", "downloads/Curso_de_Administracao_de_Empresas/Administracao_Financeira/Aulas/Planejamento_de_Fusoes.xls",,,0
		])

	addmenu(menu=["Cont",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Balanco Patrimonial", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade/Aulas/Balanco_Patrimonial.doc",,,0
	,"Campo de Atuação e Utilidade das Informações", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade/Aulas/Campo_de_Atuacao_e_Utilidade_das_Informacoes.doc",,,0
	,"Introdução a Contabilidade", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade/Aulas/Introducao_a_Contabilidade.doc",,,0
	,"Plano de Contas", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade/Aulas/Plano_de_Contas.doc",,,0
	,"Tipos de Entidades", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade/Aulas/Tipos_de_Entidades.doc",,,0
	,"Variações do Patrimônio Líquido", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade/Aulas/Variacoes_do_Patrimonio_Liquido.doc",,,0
	,"Modelo - Balanco_Patrimonial", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade/Aulas/Modelo_para_Balanco_Patrimonial.dot",,,0
	])

	addmenu(menu=["ContGer",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Custo Padrão", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade_Gerencial/Aulas/Custo_Padrao.doc",,,0
	,"Margem de Contribuição", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade_Gerencial/Aulas/Margem_de_Contribuicao.doc",,,0
	,"Margem de Segurança", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade_Gerencial/Aulas/Margem_de_Seguranca.doc",,,0
	,"Preço de Venda", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade_Gerencial/Aulas/Preco_de_Venda.doc",,,0
	,"Relação Custo, Volume, Lucro", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade_Gerencial/Aulas/Relacao_Custo,_Volume,_Lucro.doc",,,0
	,"Custeio por Absorção e Variável (Excel)", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade_Gerencial/Aulas/Exercicio_1.xls",,,0
	,"Ociosidade do DRE (Excel)", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade_Gerencial/Aulas/Exercicio_2.xls",,,0
	,"Maximização do Lucro (Excel)", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade_Gerencial/Aulas/Exercicio_3.xls",,,0
	,"Preço de Venda, Capacidade de Transformação e Mix de Produção (Excel)", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade_Gerencial/Aulas/Exercicio_4.xls",,,0
	,"Apurando Diferenças e Determinando Responsabilidades (Excel)", "downloads/Curso_de_Administracao_de_Empresas/Contabilidade_Gerencial/Aulas/Exercicio_5.xls",,,0
	])

	addmenu(menu=["AnDemFin",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Balanço Patrimonial, DRE, Índices, Prazos e Ciclos Operacionais (Excel)", "downloads/Curso_de_Administracao_de_Empresas/Analise_de_Demonstracoes_Financeiras/Aulas/Exercicio_1.xls",,,0
	,"Capital de Giro, DOAR e Fluxo de Caixa (I) (Excel)", "downloads/Curso_de_Administracao_de_Empresas/Analise_de_Demonstracoes_Financeiras/Aulas/Exercicio_2.xls",,,0
	,"Capital de Giro, DOAR e Fluxo de Caixa (II) (Excel)", "downloads/Curso_de_Administracao_de_Empresas/Analise_de_Demonstracoes_Financeiras/Aulas/Exercicio_3.xls",,,0
	])

	addmenu(menu=["Orc",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Orçamento de Vendas, Produção, Consumo e Compras (Excel)", "downloads/Curso_de_Administracao_de_Empresas/Orcamentaria/Aulas/Exercicio_1.xls",,,0
	,"Orçamento de MOD, CIF, Projeção de Custo Unit., CMV, DRE, Fluxo e Balanço Patrimonial (Excel)", "downloads/Curso_de_Administracao_de_Empresas/Orcamentaria/Aulas/Exercicio_2.xls",,,0
	])

	addmenu(menu=["MatFin",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Introdução à Finanças (Excel)", "downloads/Curso_de_Administracao_de_Empresas/Matematica_Financeira/Aulas/Financas.xls",,,0
	,"Taxas Equivalentes", "downloads/Curso_de_Administracao_de_Empresas/Matematica_Financeira/Aulas/Taxas_Equivalentes.doc",,,0
	])

	addmenu(menu=["Custos",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Introdução", "downloads/Curso_de_Administracao_de_Empresas/Custos/Aulas/Introducao.doc",,,0
	,"Rateio de Custos Diretos e Indiretos (Excel)", "downloads/Curso_de_Administracao_de_Empresas/Custos/Aulas/Exercicio_1.xls",,,0
	,"Distribuição de Custos Indiretos de Fabricação (I) (Excel)", "downloads/Curso_de_Administracao_de_Empresas/Custos/Aulas/Exercicio_2.xls",,,0
	,"Distribuição de Custos Indiretos de Fabricação (II) (Excel)", "downloads/Curso_de_Administracao_de_Empresas/Custos/Aulas/Exercicio_3.xls",,,0
	,"Departamentalização (Excel)", "downloads/Curso_de_Administracao_de_Empresas/Custos/Aulas/Exercicio_4.xls",,,0
	,"Consumo : PEPS e UEPS (Excel)", "downloads/Curso_de_Administracao_de_Empresas/Custos/Aulas/Exercicio_5.xls",,,0
	])

addmenu(menu=["AdmEmpHum",,,180,1,"",plain_style,,"left",effect,,,,,,,,,,,,
,"Atualidades", "show-menu=Atualid",,,0
,"Economia", "show-menu=Econ",,,0
,"Filosofia", "show-menu=Filos",,,0
,"Mercado de Capitais", "show-menu=MerCap",,,0
,"Psicologia", "show-menu=Psico",,,0
,"Sociologia", "show-menu=Socio",,,0
])

	addmenu(menu=["Atualid",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"A Condição Humana", "downloads/Curso_de_Administracao_de_Empresas/Atualidades/Aulas/A_Condicao_Humana.doc",,,0
	,"A economia global e exclusao social", "downloads/Curso_de_Administracao_de_Empresas/Atualidades/Aulas/A_economia_global_e_exclusão_social.doc",,,0
	,"Aula introdutória", "downloads/Curso_de_Administracao_de_Empresas/Atualidades/Aulas/Aula_introdutoria.doc",,,0
	,"Crise do Sistema Feudal e Aparecimento do Capitalismo", "downloads/Curso_de_Administracao_de_Empresas/Atualidades/Aulas/Crise_do_Sistema_Feudal_e_Aparecimento_do_Capitalismo.doc",,,0
	,"Industria Cultural", "downloads/Curso_de_Administracao_de_Empresas/Atualidades/Aulas/Industria_Cultural.doc",,,0
	,"Ocidentalização no Mundo", "downloads/Curso_de_Administracao_de_Empresas/Atualidades/Aulas/Ocidentalizacao_no_Mundo.doc",,,0
	,"O que permanece da crítica socialista ao capitalismo", "downloads/Curso_de_Administracao_de_Empresas/Atualidades/Aulas/O_que_permanece_da_critica_socialista_ao_capitalismo.doc",,,0
	,"Política Externa", "downloads/Curso_de_Administracao_de_Empresas/Atualidades/Aulas/Politica_Externa.doc",,,0
	])

	addmenu(menu=["Econ",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Ciclos e Mudanças Estruturais na Economia Brasileira do Pós-Guerra (I)", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Ciclos_e_Mudancas_Estruturais_na_Economia_Brasileira_do_Pos-Guerra_(I).doc",,,0
	,"Concepções e definições sobre a Ciência Econômica", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Concepcoes_e_definicoes_sobre_a_Ciencia_Economica.doc",,,0
	,"Considerações sobre o problema da inflação", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Consideracoes_sobre_o_problema_da_inflacao.doc",,,0
	,"Custo e Receita Marginal", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Custo_e_Receita_Marginal.doc",,,0
	,"Demanda de Mercado", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Demanda_de_Mercado.doc",,,0
	,"Elasticidade Cruzada entre 2 bens", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Elasticidade_Cruzada_entre_2_bens.doc",,,0
	,"Elasticidade e a Receita Total", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Elasticidade_e_a_Receita_Total.doc",,,0
	,"Elasticidades de Preço", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Elasticidades_de_Preco.doc",,,0
	,"Elasticidades e Renda", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Elasticidades_e_Renda.doc",,,0
	,"Equilíbrio de Mercado", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Equilibrio_de_Mercado.doc",,,0
	,"Escolas da Economia", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Escolas_da_Economia.doc",,,0
	,"Exercícios de Custo e Renda Marginal", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Exercicios_de_Custo_e_Renda_Marginal.doc",,,0
	,"Exercícios de Equilibrio de Mercado", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Exercicios_de_Equilibrio_de_Mercado.doc",,,0
	,"Fatores determinantes da Demanda", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Fatores_determinantes_da_Demanda.doc",,,0
	,"Fatores determinantes da Oferta", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Fatores_determinantes_da_Oferta.doc",,,0
	,"Método de Investigação da Ciência Econômica", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Método_de_Investigacao_da_Ciencia_Economica.doc",,,0
	,"O Problema da Organização Econômica", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/O_Problema_da_Organizacao_Economica.doc",,,0
	,"Objeto da Ciência Econômica", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Objeto_da_Ciencia_Economica.doc",,,0
	,"Oferta de Mercado", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Oferta_de_Mercado.doc",,,0
	,"Problemas Econômicos", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Problemas_Economicos.doc",,,0
	,"Processo evolutivo da Economia", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Processo_evolutivo_da_Economia.doc",,,0
	,"Renda e Produto", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Renda_e_Produto.doc",,,0
	,"Teoria da Firma (Custos e Receitas)", "downloads/Curso_de_Administracao_de_Empresas/Economia/Aulas/Teoria_da_Firma_(Custos_e_Receitas).doc",,,0
	])

	addmenu(menu=["Filos",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Evolução da Filosofia", "downloads/Curso_de_Administracao_de_Empresas/Filosofia/Aulas/Evolucao_da_Filosofia.doc",,,0
	,"Jean Paul Sartre", "downloads/Curso_de_Administracao_de_Empresas/Filosofia/Aulas/Jean_Paul_Sartre.doc",,,0
	,"Jean Paul Sartre (Capa)", "downloads/Curso_de_Administracao_de_Empresas/Filosofia/Aulas/Jean_Paul_Sartre_Capa.doc",,,0
	,"O que é Filosofia", "downloads/Curso_de_Administracao_de_Empresas/Filosofia/Aulas/O_que_e_Filosofia.doc",,,0
	,"Origem da Filosofia", "downloads/Curso_de_Administracao_de_Empresas/Filosofia/Aulas/Origem_da_Filosofia.doc",,,0
	,"Paulo Freire", "Filosofia/Aulas/Paulo_Freire.doc",,,0
	,"Programacao do Curso", "downloads/Curso_de_Administracao_de_Empresas/Filosofia/Aulas/Programacao_do_Curso.doc",,,0
	])

	addmenu(menu=["MerCap",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Origem da Moeda", "downloads/Curso_de_Administracao_de_Empresas/Mercado_de_Capitais/Aulas/Origem_da_Moeda.doc",,,0
	,"Sistema Bancário", "downloads/Curso_de_Administracao_de_Empresas/Mercado_de_Capitais/Aulas/Sistema_Bancario.doc",,,0
	,"Sistema Financeiro Nacional", "downloads/Curso_de_Administracao_de_Empresas/Mercado_de_Capitais/Aulas/Sistema_Financeiro_Nacional.doc",,,0
	,"Instituições Financeiras", "downloads/Curso_de_Administracao_de_Empresas/Mercado_de_Capitais/Aulas/Instituicoes_Financeiras.doc",,,0
	,"Mercado Financeiro", "downloads/Curso_de_Administracao_de_Empresas/Mercado_de_Capitais/Aulas/Mercado_Financeiro.doc",,,0
	,"Sistema de Pagamentos Brasileiro", "downloads/Curso_de_Administracao_de_Empresas/Mercado_de_Capitais/Aulas/SPB.doc",,,0
	])

	addmenu(menu=["Psico",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Introdução", "downloads/Curso_de_Administracao_de_Empresas/Psicologia/Aulas/Introducao.doc",,,0
	,"Monografia - Inteligencia Emocional", "downloads/Curso_de_Administracao_de_Empresas/Psicologia/Aulas/Monografia_-_Inteligencia_Emocional.doc",,,0
	,"Apresentação - Inteligencia Emocional", "downloads/Curso_de_Administracao_de_Empresas/Psicologia/Aulas/Inteligencia_Emocional.pps",,,0
	,"Roteiro - Inteligencia Emocional", "downloads/Curso_de_Administracao_de_Empresas/Psicologia/Aulas/Roteiro_-_Inteligencia_Emocional.doc",,,0
	,"Teste - Inteligencia Emocional", "downloads/Curso_de_Administracao_de_Empresas/Psicologia/Aulas/Teste_de_Inteligencia_Emocional.htm",,,0
	])

	addmenu(menu=["Socio",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Cap 1 - Ponte entre Sociologia e Administração", "downloads/Curso_de_Administracao_de_Empresas/Sociologia/Aulas/Cap_1_-_Ponte_entre_Sociologia_e_Administracao.doc",,,0
	,"Cap 2 - A Cultura das Organizações", "downloads/Curso_de_Administracao_de_Empresas/Sociologia/Aulas/Cap_2_-_A_Cultura_das_Organizacoes.doc",,,0
	,"Cap 3 - O individuo trabalha como foi socializado", "downloads/Curso_de_Administracao_de_Empresas/Sociologia/Aulas/Cap_3_-_O_individuo_trabalha_como_foi_socializado.doc",,,0
	,"Cap 4 - A interação de metais grupais e o conflito", "downloads/Curso_de_Administracao_de_Empresas/Sociologia/Aulas/Cap_4_-_A_Interacao_de_metais_grupais_e_o_conflito.doc",,,0
	,"Cultura e Organização", "downloads/Curso_de_Administracao_de_Empresas/Sociologia/Aulas/Cultura_e_Organizacao.doc",,,0
	,"Por que todo mundo quer ir para a Internet", "downloads/Curso_de_Administracao_de_Empresas/Sociologia/Aulas/Por que todo mundo quer ir para a Internet.doc",,,0
	])

addmenu(menu=["AdmEmpJur",,,180,1,"",plain_style,,"left",effect,,,,,,,,,,,,
,"Direito do Trabalho", "show-menu=DirTrab",,,0
,"Direito Tributário", "show-menu=DirTrib",,,0
])

	addmenu(menu=["DirTrab",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Alteração de Contrato Individual de Trabalho", "downloads/Curso_de_Administracao_de_Empresas/Direito_do_Trabalho/Aulas/Alteracao_de_Contrato_Individual_de_Trabalho.doc",,,0
	,"Contrato Individual de Trabalho", "downloads/Curso_de_Administracao_de_Empresas/Direito_do_Trabalho/Aulas/Contrato_Individual_de_Trabalho.doc",,,0
	,"Duração do Trabalho", "downloads/Curso_de_Administracao_de_Empresas/Direito_do_Trabalho/Aulas/Duracao_do_Trabalho.doc",,,0
	,"Extinção do Contrato Individual de Trabalho", "downloads/Curso_de_Administracao_de_Empresas/Direito_do_Trabalho/Aulas/Extincao_do_Contrato_Individual_de_Trabalho.doc",,,0
	,"Fontes do Direito de Trabalho", "downloads/Curso_de_Administracao_de_Empresas/Direito_do_Trabalho/Aulas/Fontes_do_Direito_de_Trabalho.doc",,,0
	,"Noções de Direito Coletivo de Trabalho", "downloads/Curso_de_Administracao_de_Empresas/Direito_do_Trabalho/Aulas/Nocoes_de_Direito_Coletivo_de_Trabalho.doc",,,0
	,"Periodo de Descanso", "downloads/Curso_de_Administracao_de_Empresas/Direito_do_Trabalho/Aulas/Periodo de Descanso.doc",,,0
	,"Princípios do Direito de Trabalho", "downloads/Curso_de_Administracao_de_Empresas/Direito_do_Trabalho/Aulas/Principios_do_Direito_de_Trabalho.doc",,,0
	,"Questionario", "downloads/Curso_de_Administracao_de_Empresas/Direito_do_Trabalho/Aulas/Questionario.doc",,,0
	,"Salário e Remuneração", "downloads/Curso_de_Administracao_de_Empresas/Direito_do_Trabalho/Aulas/Salario_e_Remuneracao.doc",,,0
	,"Sujeitos na Relação de Trabalho", "downloads/Curso_de_Administracao_de_Empresas/Direito_do_Trabalho/Aulas/Sujeitos_na_Relacao_de_Trabalho.doc",,,0
	,"Suspensão e Interrupção do Contrato Individual de Trabalho", "downloads/Curso_de_Administracao_de_Empresas/Direito_do_Trabalho/Aulas/Suspensao_e_Interrupcao_do_Contrato_Individual_de_Trabalho.doc",,,0
	,"Trabalho da Mulher e do Menor", "downloads/Curso_de_Administracao_de_Empresas/Direito_do_Trabalho/Aulas/Trabalho_da_Mulher_e_do_Menor.doc",,,0
	])

	addmenu(menu=["DirTrib",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Aplicação da Legislação Tributária", "downloads/Curso_de_Administracao_de_Empresas/Direito_Tributario/Aulas/Aplicacao_da_Legislacao_Tributaria.doc",,,0
	,"Atividade Financeira do Estado", "downloads/Curso_de_Administracao_de_Empresas/Direito_Tributario/Aulas/Atividade_Financeira_do_Estado.doc",,,0
	,"Capacidade e Resposabilidade", "downloads/Curso_de_Administracao_de_Empresas/Direito_Tributario/Aulas/Capacidade_e_Resposabilidade.doc",,,0
	,"Classificação da Constituição", "downloads/Curso_de_Administracao_de_Empresas/Direito_Tributario/Aulas/Classificacao_da_Constituicao.doc",,,0
	,"Crédito Tributário da Obrigação Principal", "downloads/Curso_de_Administracao_de_Empresas/Direito_Tributario/Aulas/Credito_Tributario_da_Obrigacao_Principal.doc",,,0
	,"Definição de Constituição", "downloads/Curso_de_Administracao_de_Empresas/Direito_Tributario/Aulas/Definicao_de_Constituicao.doc",,,0
	,"Definição de Estado", "downloads/Curso_de_Administracao_de_Empresas/Direito_Tributario/Aulas/Definicao_de_Estado.doc",,,0
	,"Legislação Tributária", "downloads/Curso_de_Administracao_de_Empresas/Direito_Tributario/Aulas/Legislacao_Tributaria.doc",,,0
	,"O Estado e o Poder Tributário", "downloads/Curso_de_Administracao_de_Empresas/Direito_Tributario/Aulas/O_Estado_e_o_Poder_Tributario.doc",,,0
	,"Obrigação Tributária", "downloads/Curso_de_Administracao_de_Empresas/Direito_Tributario/Aulas/Obrigacao_Tributaria.doc",,,0
	,"Orçamento Público", "downloads/Curso_de_Administracao_de_Empresas/Direito_Tributario/Aulas/Orcamento_Publico.doc",,,0
	,"Responsabilidade e Denúncia Espontânea.doc", "downloads/Curso_de_Administracao_de_Empresas/Direito_Tributario/Aulas/Responsabilidade_e_Denuncia_Espontanea.doc",,,0
	,"Tributos", "downloads/Curso_de_Administracao_de_Empresas/Direito_Tributario/Aulas/Tributos.doc",,,0
	,"Vigência da Legislação Tributária.doc", "downloads/Curso_de_Administracao_de_Empresas/Direito_Tributario/Aulas/Vigencia_da_Legislacao_Tributaria.doc",,,0
	])

addmenu(menu=["AdmEmpTec",,,180,1,"",plain_style,,"left",effect,,,,,,,,,,,,
,"Abordagens da Administração", "show-menu=AbordAdm",,,0
,"Administração de Materiais", "show-menu=AdmMat",,,0
,"Administração da Produção", "show-menu=AdmProd",,,0
,"Marketing", "show-menu=Mkt",,,0
,"Organização, Sistemas e Métodos", "show-menu=Osm",,,0
])

	addmenu(menu=["AbordAdm",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Administração da Qualidade", "downloads/Curso_de_Administracao_de_Empresas/Abordagens_da_Administracao/Aulas/Administracao_de_Qualidade.pps",,,0
	])

	addmenu(menu=["AdmMat",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Administração de Materiais", "downloads/Curso_de_Administracao_de_Empresas/Administracao_de_Materiais/Aulas/Administracao_de_Materiais.doc",,,0
	,"Compras", "downloads/Curso_de_Administracao_de_Empresas/Administracao_de_Materiais/Aulas/Compras.doc",,,0
	,"Controle de Estoques", "downloads/Curso_de_Administracao_de_Empresas/Administracao_de_Materiais/Aulas/Controle_de_Estoques.doc",,,0
	,"Sistema de Controle de Estoques", "downloads/Curso_de_Administracao_de_Empresas/Administracao_de_Materiais/Aulas/Sistema_de_Controle_de_Estoques.doc",,,0
	,"Sistemas", "downloads/Curso_de_Administracao_de_Empresas/Administracao_de_Materiais/Aulas/Sistemas.doc",,,0
	,"Organização Industrial", "downloads/Curso_de_Administracao_de_Empresas/Administracao_de_Materiais/Aulas/Organizacao_Industrial.doc",,,0
	,"Sistema de Lote Econômico", "downloads/Curso_de_Administracao_de_Empresas/Administracao_de_Materiais/Aulas/Sistema_de_Lote_Economico.doc",,,0
	,"Teorias de Decisão", "downloads/Curso_de_Administracao_de_Empresas/Administracao_de_Materiais/Aulas/Teorias_de_Decisao.doc",,,0
	])

	addmenu(menu=["AdmProd",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Administração de Projetos", "downloads/Curso_de_Administracao_de_Empresas/Administracao_da_Producao/Aulas/Administracao_de_Projetos.doc",,,0
	,"Automação", "downloads/Curso_de_Administracao_de_Empresas/Administracao_da_Producao/Aulas/Automacao.doc",,,0
	,"Histórico de Administração da Produção", "downloads/Curso_de_Administracao_de_Empresas/Administracao_da_Producao/Aulas/Historico_de_Administracao_da_Producao.doc",,,0
	,"Planejamento Agregado", "downloads/Curso_de_Administracao_de_Empresas/Administracao_da_Producao/Aulas/Planejamento_Agregado.doc",,,0
	,"Programação Linear para Planejamento Agregado", "downloads/Curso_de_Administracao_de_Empresas/Administracao_da_Producao/Aulas/Programacao_Linear_para_Planejamento_Agregado.doc",,,0
	,"Visão Sistêmica", "downloads/Curso_de_Administracao_de_Empresas/Administracao_da_Producao/Aulas/Visao_Sistemica.doc",,,0
	,"Arranjo Físico", "downloads/Curso_de_Administracao_de_Empresas/Administracao_da_Producao/Aulas/Arranjo_Fisico.doc",,,0
	,"Estratégia de Operações", "downloads/Curso_de_Administracao_de_Empresas/Administracao_da_Producao/Aulas/Estrategia_de_Operacoes.doc",,,0
	,"Localização de Empresas", "downloads/Curso_de_Administracao_de_Empresas/Administracao_da_Producao/Aulas/Localizacao_de_Empresas.doc",,,0
	,"Problemas de Distribuição", "downloads/Curso_de_Administracao_de_Empresas/Administracao_da_Producao/Aulas/Problemas_de_Distribuicao.doc",,,0
	,"Projeto de Produto e Processo", "downloads/Curso_de_Administracao_de_Empresas/Administracao_da_Producao/Aulas/Projeto_de_Produto_e_Processo.doc",,,0
	])

	addmenu(menu=["Mkt",,,180,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Parte I", "show-menu=MktI",,,0
	,"Parte II", "show-menu=MktII",,,0
	,"Parte III", "show-menu=MktIII",,,0
	])

		addmenu(menu=["MktI",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
		,"Administração de Linha de Produtos, Marcas, Embalagem e Rotulagem", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Administracao_de_Linha_de_Produtos,_Marcas,_Embalagem_e_Rotulagem.doc",,,0
		,"Ambiente de Marketing", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Ambiente_de_Marketing.doc",,,0
		,"Análise do Mercado Consumidor", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Analise_do_Mercado_Consumidor.doc",,,0
		,"Atração e Retenção de Clientes", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Atracao_e_Retencao_de_Clientes.doc",,,0
		,"Comportamento do Consumidor Organizacional", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Ambiente_de_Marketing.doc",,,0
		,"Conceitos gerais de marketing", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Conceitos_gerais_de_marketing.doc",,,0
		,"Criação de Valor e Satisfação do Cliente", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Criacao_de_Valor_e_Satisfacao_do_Cliente.doc",,,0
		,"Definição e conceituação de composto de Marketing", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Definicao_e_conceituacao_de_composto_de_marketing.doc",,,0
		,"Diferenciação e posicionamento da oferta no mercado", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Diferenciacao_e_posicionamento_da_oferta_no_mercado.doc",,,0
		,"Distribuição de Valor e Satisfação para o Cliente", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Distribuicao_de_Valor_e_Satisfacao_para_o_Cliente.doc",,,0
		,"Marketing de Serviços", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Marketing_de_Servicos.doc",,,0
		,"Pesquisa de Marketing", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Pesquisa_de_Marketing.doc",,,0
		,"Segmentação de Mercado", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Segmentacao_de_Mercado.doc",,,0
		,"Seleção de Mercado-alvo", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Selecao_de_Mercado-alvo.doc",,,0
		,"Sistema de Informações de Marketing", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Sistema_de_Informacoes_de_Marketing.doc",,,0
		])

		addmenu(menu=["MktII",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
		,"Estratégias e programas de preços", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Estrategias_e_programas_de_precos.doc",,,0
		,"Gerência dos Canais de Marketing", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Gerencia_dos_Canais_de_Marketing.doc",,,0
		,"Gerência de Varejo e Atacado", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Gerencia_de_Varejo_e_Atacado.doc",,,0
		,"Logística de Mercado", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Logistica_de_Mercado.doc",,,0
		,"Gerência da Comunicação Integrada de Marketing", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Gerencia_da_comunicacao_integrada.doc",,,0
		,"Desenvolvimento e Gerenciamento de Propaganda", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Desenvolvimento_e_gerenciamento_de_propaganda.doc",,,0
		,"Desenvolvimento e Gerenciamento de Publicidade", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Desenvolvimento_e_gerenciamento_de_publicidade.doc",,,0
		,"Desenvolvimento e Gerenciamento de Promoção de Vendas", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Desenvolvimento_e_gerenciamento_de_promocao_de_vendas.doc",,,0
		,"Desenvolvimento e Gerenciamento de Merchandising", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Desenvolvimento_e_gerenciamento_de_merchandising.doc",,,0
		,"Desenvolvimento e Gerenciamento de Relações Públicas", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Desenvolvimento_e_gerenciamento_de_relacoes_publicas.doc",,,0
		,"Desenvolvimento e Gerenciamento de Venda Pessoal", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Desenvolvimento_e_gerenciamento_de_venda_pessoal.doc",,,0
		])

		addmenu(menu=["MktIII",,,250,1,"",plain_style,,"left",effect,,,,,,,,,,,,
		,"Análise SWOT", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Analise_SWOT.doc",,,0
		,"Ciclo de Vida do Produto", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Ciclo_de_Vida_do_Produto.doc",,,0
		,"Identificação dos Concorrentes", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Identificacao_dos_Concorrentes.doc",,,0
		,"Forças que Regem a Concorrência", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Forcas_que_Regem_a_Concorrencia.doc",,,0
		,"Estratégia de Marketing para o Mercado Global", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Estrategias_de_Marketing_para_o_Mercado_Global.doc",,,0
		,"Gerência de Marketing Direto", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Gerencia_de_Marketing_Direto.doc",,,0
		,"Marketing On-Line", "downloads/Curso_de_Administracao_de_Empresas/Marketing/Aulas/Marketing_Online.doc",,,0
		])

	addmenu(menu=["Osm",,,180,1,"",plain_style,,"left",effect,,,,,,,,,,,,
	,"Apostila", "downloads/Curso_de_Administracao_de_Empresas/OSM/apostila/APOSTILA_FULL.exe",,,0
	,"Trabalho em Aula", "downloads/Curso_de_Administracao_de_Empresas/OSM/Aulas/Trabalho_OSM_Yogrude.doc",,,0
	])

dumpmenus()