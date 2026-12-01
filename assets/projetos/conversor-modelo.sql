-- ============================================================
-- MODELO DE DADOS - CONVERSOR DE MOEDAS
-- Oracle SQL / Oracle SQL Developer Data Modeler
-- ------------------------------------------------------------
-- Gerado a partir da entidade Cotacao, da CotacaoConfiguration
-- e da migration Inicial do EF Core (SQLite) do projeto,
-- adaptado para Oracle.
--
-- Adaptações SQLite/EF Core -> Oracle:
--   int (identity)  -> NUMBER(10) GENERATED ALWAYS AS IDENTITY
--   string(3)       -> VARCHAR2(3)
--   decimal(18,8)   -> NUMBER(18,8)
--   DateTime (UTC)  -> TIMESTAMP
-- ============================================================

-- ============================================================
-- TABELA: COTACAO
-- Histórico das cotações consultadas na AwesomeAPI.
-- Cada linha é o valor de 1 unidade da moeda de origem
-- na moeda de destino (ex.: 1 USD = 5,5582 BRL).
-- ============================================================

CREATE TABLE cotacao (
    id             NUMBER(10) GENERATED ALWAYS AS IDENTITY
                   (START WITH 1 NOCACHE) NOT NULL,
    moeda_origem   VARCHAR2(3)    NOT NULL,
    moeda_destino  VARCHAR2(3)    NOT NULL,
    valor          NUMBER(18, 8)  NOT NULL,
    data_consulta  TIMESTAMP      NOT NULL
);

ALTER TABLE cotacao
    ADD CONSTRAINT pk_cotacao PRIMARY KEY (id);

-- Consulta típica: histórico de um par de moedas por período
CREATE INDEX ix_cotacao_par_data
    ON cotacao (moeda_origem, moeda_destino, data_consulta);

COMMENT ON TABLE  cotacao               IS 'Histórico de cotações consultadas na AwesomeAPI';
COMMENT ON COLUMN cotacao.moeda_origem  IS 'Código ISO 4217 da moeda de origem (ex.: USD)';
COMMENT ON COLUMN cotacao.moeda_destino IS 'Código ISO 4217 da moeda de destino (ex.: BRL)';
COMMENT ON COLUMN cotacao.valor         IS 'Valor de 1 unidade da origem no destino (8 casas para criptomoedas)';
COMMENT ON COLUMN cotacao.data_consulta IS 'Data e hora da cotação em UTC';
