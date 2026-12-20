// Gerado por scripts/gerar-treino-xadrez.mjs; não editar à mão. Problemas do banco aberto do Lichess (CC0), conferidos com o Stockfish.
// Cada linha: id|tema|dificuldade|posição|lances (o primeiro é do adversário; depois alternam estudante e resposta).
export const BANCO = `
1GiMr|zugzwang|753|8/4p3/4p1p1/1pkrP1Pp/p1pR1P1P/2P1K3/PP6/8 w - - 12 36|a2a3 d5d4 c3d4 c5d5
0Jrpo|zugzwang|844|8/8/p7/1p4K1/1P2k1p1/1P4P1/8/8 b - - 5 60|e4f3 g5h4 f3e4 h4g4
0jYpY|zugzwang|884|8/8/8/8/Kpk5/8/1P6/8 w - - 3 54|b2b3 c4c3 a4b5 c3b3
0T4nK|zugzwang|887|8/8/1p1p1pk1/1P1P2Pp/5K1P/5P2/8/8 b - - 0 40|f6g5 h4g5 h5h4 f4g4 h4h3 g4h3
1iJWR|zugzwang|890|8/5k2/8/r2RKP2/5P2/8/8/8 b - - 12 69|a5d5 e5d5 f7f6 d5e4
1Bee7|zugzwang|909|8/3k4/5p2/1pP1p1p1/4P1Pp/2K2P1P/8/8 w - - 1 43|c3b4 d7c6 b4c3 c6c5
0AfZp|zugzwang|924|8/8/4p3/1p1pP1p1/k2P1p2/PpK2PpP/1P4P1/8 w - - 3 44|c3d3 b5b4 a3b4 a4b4
0Svz6|zugzwang|943|8/8/3k3p/1p3p2/1P1K1P2/7P/8/8 w - - 1 45|d4d3 d6d5 h3h4 h6h5 d3e3 d5c4
1ITyd|zugzwang|975|8/8/2kp1K2/4r3/4PR2/8/8/8 b - - 8 43|c6c5 f4f5 c5d4 f5e5 d6e5 f6f5
09gjM|zugzwang|980|8/8/1p2k3/pP3ppp/P2KP3/6PP/8/8 b - - 0 48|f5e4 d4e4 e6d6 e4f5
1PrL0|zugzwang|987|8/8/3k2p1/p1p1p1P1/P1P2K2/1P6/8/8 w - - 0 68|f4e4 d6e6 e4e3 e6f5
0NFRA|zugzwang|997|8/6K1/4k3/5p2/5P2/8/8/8 b - - 2 77|e6d5 g7f6 d5e4 f6g5
03FZ5|zugzwang|1096|8/8/3k1np1/p4p2/1pBP1Pp1/1P2K1P1/7P/8 b - - 1 45|f6d5 c4d5 d6d5 e3d3 d5d6 d3c4 d6c6 d4d5
071op|zugzwang|1105|8/8/p1p5/1p2kp1p/1P5P/P1P2KP1/8/8 b - - 0 44|e5f6 f3f4 f6e6 f4g5
08s4P|zugzwang|1175|8/8/8/p7/1pPkp1p1/1P4P1/P2K4/8 b - - 1 51|e4e3 d2e2 d4e4 c4c5 e4d5 e2e3
067E4|zugzwang|1205|8/5p2/p1k1p3/Pp2Pp1p/1P1K3P/8/6P1/8 b - - 0 42|c6b7 d4c5 b7c7 g2g3 f7f6 e5f6
0Bzxd|zugzwang|1263|8/6k1/8/5p1p/7P/5KP1/8/8 b - - 1 56|g7f6 f3f4 f6e6 f4g5 e6e5 g5h5 f5f4 g3f4 e5f4 h5g6
09JvN|zugzwang|1304|8/p1p3p1/1kp2p2/6p1/2PK2P1/1P1P4/5P2/8 b - - 2 36|c6c5 d4d5 g7g6 d5e6 b6a5 e6f6
04zcb|zugzwang|1309|8/8/1k6/1Pp1p1p1/p1P1P1Pp/7P/1K6/8 b - - 0 47|b6a5 b2a3 a5b6 a3a4 b6c7 a4a5
04iyl|zugzwang|1310|8/8/1pk5/4p1pp/2K1Pp2/2P2P1P/6P1/8 b - - 0 38|h5h4 c4b4 b6b5 c3c4 b5c4 b4c4
09Mof|zugzwang|1343|8/7p/1p6/p7/P5Pp/1P5P/k1K5/8 b - - 0 44|h7h6 c2c3 a2a3 c3c4
00m6L|zugzwang|1353|8/8/k6p/p4p1P/p1p1pP2/K1P1P3/1P6/8 w - - 1 49|a3a4 a6b6 a4a3 b6b5 a3a2 b5a4
0Dl01|zugzwang|1364|8/8/p1k1p2p/1p2P1p1/1P1K2P1/7P/P7/8 b - - 0 49|c6d7 d4c5 d7c7 a2a3 c7b7 c5d6
05VzD|zugzwang|1382|8/5k2/4pNp1/pp1pP2n/2pP3P/P1P5/1P6/5K2 w - - 0 36|f6h5 g6h5 f1e2 f7g6 e2e3 g6f5 a3a4 b5a4 e3f3 a4a3 b2a3 a5a4 f3e3 f5g4
08ArW|zugzwang|1471|8/8/4k1p1/7p/4KP1P/8/8/8 w - - 6 51|e4f3 e6f5 f3e3 f5g4 e3e4 g4h4 e4f3 h4h3 f4f5 g6f5
08Oqo|zugzwang|1487|8/4k3/2R1P3/2Pp4/4r2p/3K2pP/6P1/8 b - - 0 55|e4e6 c6e6 e7e6 d3d4
05PrB|zugzwang|1508|8/4k3/2pb1p2/5P2/p1P1K3/2P5/P2B4/8 w - - 4 49|d2f4 d6f4 e4f4 e7d6 f4e4 d6c5 e4d3 a4a3
04yy4|zugzwang|1511|8/p7/1pp5/8/PPP5/4Kp2/5Pk1/8 w - - 0 41|c4c5 b6c5 b4c5 a7a5 e3e4 g2f2
07KTr|zugzwang|1542|8/8/6kp/pp1p4/2pP2K1/P1P4P/1P6/8 w - - 2 48|h3h4 h6h5 g4f4 g6f6
01VR8|zugzwang|1548|3r4/5p2/1k2p3/pp1BPp1p/5P1P/1P2K1P1/P2R4/8 b - - 2 32|d8d5 d2d5 e6d5 e3d4 b6c6 a2a3
02U6o|zugzwang|1580|8/6R1/3Pk1p1/3r4/2K5/6P1/8/8 b - - 16 54|d5d6 g7g6 e6e5 g6d6 e5d6 c4d4 d6e6 d4e4 e6f6 e4f4 f6g6 f4g4
03nUA|zugzwang|1588|8/8/p6p/2p1k1p1/P3P1P1/4K3/1P6/8 b - - 0 39|c5c4 a4a5 e5e6 e3d4 h6h5 g4h5
02kQm|zugzwang|1636|8/8/8/pp6/4k1p1/P1P3P1/1P3K2/8 w - - 2 53|f2e2 a5a4 b2b3 a4b3
08uwv|zugzwang|1708|8/8/5pp1/2k5/p6P/P1K5/5P2/8 w - - 6 55|f2f4 f6f5 c3d3 c5d5
05QfW|zugzwang|1719|8/p7/1p1k1n2/3p1P2/PP1K1N2/8/8/8 b - - 0 48|a7a5 b4b5 f6e4 f4d5
00HqY|zugzwang|1772|8/6p1/8/6k1/4P3/5KpP/8/8 b - - 3 46|g5h4 f3g2 h4g5 g2g3
08oog|zugzwang|1856|8/1p3p2/8/1kPK1p1p/5P2/6PP/8/8 w - - 2 37|d5d6 b5c4 d6e5 c4c5
07ijR|zugzwang|1858|8/k7/pp6/1P1p2p1/P2P2P1/2K5/8/8 b - - 4 50|a7b7 b5a6 b7a6 c3b4 a6a7 b4b5 a7b7 a4a5 b6a5 b5a5
05P2i|zugzwang|1864|8/3k2p1/1p1Np2p/1P2P1PP/8/4nK2/8/8 b - - 4 45|e3f5 d6f5 e6f5 f3f4 d7e6 g5g6 e6e7 f4f5
02Rzn|zugzwang|1977|8/7p/7p/4p2k/4P2P/5KP1/8/8 w - - 1 48|f3g2 h5g4 g2f2 g4h3 f2f3 h6h5 f3f2 h3h2
06Wql|zugzwang|2110|8/8/2p5/4kppK/pP2Pp2/P4P2/5P2/8 w - - 0 38|e4f5 e5f5 h5h6 g5g4 f3g4 f5g4 h6g6 f4f3 g6f6 g4h3 f6e5 h3g2
00SiY|zugzwang|2111|8/8/3p2N1/3Pp1n1/4Pp1p/3k1P1P/6K1/8 w - - 8 57|g6h4 d3e2 h4f5 g5f3
0846j|zugzwang|2135|8/8/8/2p1pkpp/1pP5/1P1P1K1P/6P1/8 b - - 1 48|g5g4 h3g4 h5g4 f3e3 f5g5 e3e4 g5h4 e4e5
00QyM|zugzwang|2140|8/3k4/1pp3p1/4Pp1p/2PK1P1P/pP6/P7/8 b - - 1 35|d7e6 b3b4 e6e7 b4b5 c6b5 c4b5
06avE|zugzwang|2149|8/1p3p2/3kpPp1/P1p4p/2P1K3/5P2/6PP/8 w - - 1 43|g2g4 h5g4 f3g4 g6g5 e4d3 d6e5 d3e3 e5f6
06xjz|zugzwang|2155|8/8/7p/1p3k2/2p4P/P1P1K3/8/8 b - - 1 53|f5e5 h4h5 e5d5 e3f4 d5c5 f4f5
075t1|zugzwang|2167|8/8/1pk1p1p1/3pP1Pp/PK1P3P/8/8/8 b - - 0 38|c6b7 b4b5 b7c7 a4a5 b6a5 b5a5 c7c6 a5a6
05lpo|zugzwang|2185|8/p7/1p2k3/1Pp2ppp/2P3P1/4KP1P/P7/8 b - - 0 32|f5g4 f3g4 h5g4 h3g4 e6e5 a2a3
0K2Jo|zugzwang|2302|8/6k1/7p/8/5pP1/5K1P/8/8 b - - 3 61|g7g6 f3f4 g6f6 h3h4 f6e6 f4e4
0DVty|zugzwang|2304|8/8/8/p1k3pp/3p4/P2K1PPP/8/8 w - - 1 42|h3h4 g5h4 g3h4 a5a4 f3f4 c5d5
019vo|zugzwang|2354|8/5ppp/8/5KPP/5P2/4k3/8/8 b - - 0 41|e3f3 h5h6 g7h6 g5h6 f3g3 f5g5
0K5Xk|zugzwang|2355|8/7p/4kP1P/p1p5/1pp2K2/P1P5/1P6/8 w - - 1 35|f4g5 a5a4 f6f7 e6f7 g5f5 b4b3
0PV2L|zugzwang|2368|8/1pp5/3p4/p2P4/P1P2k2/2PK4/8/8 w - - 2 42|d3d4 b7b6 d4d3 f4f3 d3d2 f3f2
03L7e|zugzwang|2371|8/8/3p1p1p/1p2k1p1/1P4PP/2PK2P1/8/8 b - - 1 35|e5d5 h4h5 d5e5 c3c4 b5c4 d3c4 d6d5 c4d3
05VnQ|zugzwang|2433|8/8/pp1p1k1p/2pP2p1/2P1K1P1/1P5P/P7/8 w - - 0 45|e4e3 f6e5 a2a3 b6b5 e3d3 b5c4
08wbB|zugzwang|2482|8/ppk4p/2pp2p1/3P2P1/PPP1K1P1/8/8/8 b - - 0 38|c6d5 e4d5 c7d7 a4a5 d7e7 a5a6 b7a6 d5c6
02ZOs|zugzwang|2483|2R5/8/8/1p6/nk6/1p6/1K6/8 w - - 8 55|b2b1 b4a3 c8c6 b3b2 c6a6 a3b3 a6a4 b3a4 b1b2 a4b4
00zu9|zugzwang|2536|8/1p3p2/4p1k1/P2pPpPp/1p1P3K/1P5P/5P2/8 w - - 8 43|f2f3 f5f4 a5a6 f7f6 e5f6 b7a6
0CXAn|zugzwang|2582|8/6p1/8/1p1pkP1p/6P1/5K1P/2P5/8 w - - 0 42|f3e3 h5g4 h3g4 b5b4 e3d3 e5f4 d3d4 f4g4 f5f6 g7f6
0Hxew|zugzwang|2612|8/5p2/6p1/8/7K/5P1P/1k6/8 b - - 0 46|b2c3 h4g5 c3d4 f3f4 d4e4 h3h4 e4f3 f4f5 f3g3 f5f6 g3h3 h4h5 g6h5 g5h5
0gFJQ|quieto|819|1r4k1/1P3p1p/4p1p1/8/1RP5/5P2/8/3K4 b - - 0 37|h7h5 c4c5 g8f8 c5c6
0wctg|quieto|827|8/2K4p/8/6p1/1P6/7P/8/5k2 b - - 0 43|f1g2 b4b5 g2h3 b5b6 g5g4 b6b7
00MWz|quieto|860|8/8/2B5/4pK2/3k1pPp/5n1P/8/8 b - - 3 57|f3g1 g4g5 g1e2 g5g6
0kQhC|quieto|882|8/8/8/4ppK1/4k3/R2p2P1/8/8 w - - 0 72|a3d3 e4d3 g5f5 e5e4 g3g4 e4e3 g4g5 e3e2 g5g6 e2e1q
0nrbL|quieto|915|8/8/8/7p/7k/4KP2/8/8 w - - 0 49|e3e4 h4g3 f3f4 h5h4 f4f5 h4h3 f5f6 h3h2 f6f7 h2h1q
09Lzt|quieto|933|8/8/1p5p/1K4p1/8/2P3kP/P7/8 w - - 2 45|b5b6 g3h3 b6b5 g5g4 c3c4 g4g3 c4c5 g3g2
0nSvI|quieto|959|8/8/3k4/p2P1Kpp/P7/8/6P1/8 b - - 2 37|d6d5 f5g5 d5c4 g5h5 c4b4 g2g4 b4a4 g4g5 a4b3 g5g6 b3b2 g6g7 a5a4 g7g8q
10dKU|quieto|972|6k1/R6p/2K5/6p1/8/5p2/8/8 w - - 0 49|a7a4 f3f2 a4a1 g5g4 c6d5 g4g3
0WYof|quieto|973|8/8/4pk2/5p2/5P1K/7P/8/8 w - - 0 50|h4h5 e6e5 f4e5 f6e5 h5g5 f5f4 g5g4 e5e4 h3h4 f4f3
0jcW1|quieto|973|8/8/3pk2K/8/6P1/8/8/8 b - - 2 52|d6d5 g4g5 d5d4 g5g6 e6f6 g6g7 f6f7 h6h7
0BaF8|quieto|996|8/1R4pk/7p/p1p5/8/3p3P/P5P1/7K w - - 0 44|b7b5 d3d2 b5b1 c5c4 b1d1 c4c3
0uXv1|quieto|997|8/8/3pK3/p1pP4/2P5/k7/1R6/8 w - - 2 50|e6f6 a3b2 f6e7 a5a4 e7d6 a4a3
01luH|quieto|1124|2k5/p7/8/4P2p/5Q2/1PPqP1PK/7P/8 w - - 3 44|f4c4 d3c4 b3c4 a7a5 h3h4 a5a4 h4h5 a4a3
02TLp|quieto|1134|8/8/5p2/1p5p/2k1Kp2/P5P1/7P/8 w - - 0 36|g3f4 c4b3 e4f5 b3a3 f5f6 b5b4 f6e7 b4b3 f4f5 b3b2 f5f6 b2b1q
01nyk|quieto|1169|8/1k6/1P2p1p1/2KpP3/7P/8/8/8 w - - 1 48|c5d6 d5d4 d6e6 d4d3
04JQd|quieto|1196|8/8/5p1p/5R2/2K5/2P3k1/Pr6/8 b - - 1 46|b2f2 f5f2 g3f2 a2a4 f6f5 a4a5 f5f4 a5a6 f4f3 a6a7
01gGh|quieto|1296|8/7p/3p1p2/2pP4/P3k3/1P1p4/6P1/4K3 b - - 3 37|c5c4 b3c4 e4d4 a4a5 d4c4 a5a6 c4d5 a6a7
00q7m|quieto|1300|5k2/7q/4Q3/1p6/6P1/8/6K1/8 w - - 1 62|e6f5 h7f5 g4f5 b5b4 g2f1 b4b3 f1e1 b3b2
040ke|quieto|1308|2rq1rk1/5Bbp/p5p1/1p2pb2/7P/P1N5/1PQ1NPP1/1K1R3R b - - 0 18|f8f7 d1d8 c8d8 c3e4 f5e4 c2e4
019Qi|quieto|1326|3k4/p1pp3p/1p3K2/8/5P2/8/8/8 b - - 4 44|d8e8 f6g7 h7h5 f4f5 h5h4 f5f6
00i6P|quieto|1327|1r2R2k/3P2p1/p4q1p/8/2P5/5P2/P4P1P/6K1 b - - 1 34|f6f8 e8f8 b8f8 c4c5 f8d8 c5c6
04RPC|quieto|1329|8/8/6pp/2k3P1/p4K1P/P7/8/8 b - - 0 52|h6g5 f4g5 c5c4 g5g6 c4b3 h4h5 b3a3 h5h6 a3a2 h6h7 a4a3 h7h8q
03qIH|quieto|1387|8/4Kb2/p5k1/6Pp/4P2P/P1P5/8/8 b - - 6 57|g6g7 e4e5 f7c4 e5e6
03f9e|quieto|1399|7R/8/8/2P2b2/3K1P2/8/6kp/8 w - - 1 60|d4e5 f5h3 c5c6 h2h1q
00xxi|quieto|1415|6r1/7P/5K2/8/2P2k2/P7/8/8 b - - 0 68|g8f8 f6g7 f8d8 h7h8q d8h8 g7h8 f4e4 a3a4 e4d4 a4a5
012wC|quieto|1543|r2q1rk1/pbpn1p2/1p1bpn1Q/8/8/1B1P1NN1/PPP2PPP/R3K2R b KQ - 0 12|f6h7 g3h5 d8f6 h5f6
00gyK|quieto|1578|5rk1/5pp1/3p3p/4p1N1/8/PR6/1p3PPP/6K1 w - - 0 33|g5e4 f8c8 g2g3 c8c1
01Epj|quieto|1585|5r2/1p2Q3/8/pk3rK1/5P2/3P3P/8/8 w - - 2 46|g5g6 f8f6 e7f6 f5f6 g6f6 a5a4 f4f5 a4a3 f6g6 a3a2 f5f6 a2a1q
00ieR|quieto|1595|6k1/1p3p1p/4p1p1/1P1pP3/P7/4r3/7P/1R4K1 b - - 0 33|e3e5 a4a5 d5d4 a5a6 e5b5 b1b5
00Bg0|quieto|1607|8/3k4/3P1K2/p2R4/5r2/5P2/8/8 w - - 1 57|d5f5 f4f5 f6f5 a5a4 f5e4 a4a3 e4d3 a3a2
01UPC|quieto|1634|3r1k2/1b3ppQ/p2q3p/1p2b3/8/P2p2P1/1P3P1P/1BR1R1K1 w - - 0 31|c1d1 d6d5 h7h8 f8e7 e1e5 d5e5 h8d8 e7d8
00aG8|quieto|1637|1r3k2/p4ppp/2rN4/8/P2P4/8/2P2PPP/3Q2K1 w - - 3 23|d6f5 c6b6 g1f1 b6b1 d1b1 b8b1
01BWS|quieto|1670|5k2/p7/6RN/6K1/1pq5/8/P7/8 b - - 12 54|c4f1 g6f6 f1f6 g5f6 a7a5 h6f5 b4b3 a2b3
00m5H|quieto|1679|8/1p5p/6p1/2P2k2/1P6/P3qp1Q/8/5K2 b - - 5 43|f5e4 h3e6 e4d4 e6e3 d4e3 b4b5 g6g5 c5c6
00iQD|quieto|1691|8/8/8/3K2kp/8/2P1P3/8/8 w - - 0 50|c3c4 h5h4 d5e4 g5g4 c4c5 h4h3 e4e5 h3h2 c5c6 h2h1q
01RxX|quieto|1755|3r3r/2k2ppp/p1n1p3/8/PpR5/3P4/1P2NPPP/4R1K1 b - - 2 21|d8d3 e1c1 d3d6 e2d4 d6d4 c4d4
00Nay|quieto|1810|r2q1r2/ppp2pk1/3p1n2/4p1p1/2B1P3/2NP2Q1/PPP5/2K4R b - - 0 19|g7g6 g3h3 f8h8 h3f5 g6g7 f5g5
02Jyd|quieto|1894|4rk2/5p2/3R4/3P2R1/2p1r2p/2P4P/5KP1/8 w - - 0 34|d6c6 e4f4 f2g1 e8e1 g1h2 f4f1 c6c8 f8e7 g5e5 e1e5
02Yzg|quieto|1914|8/8/2P1k3/8/8/p2P2Bp/Kb6/8 b - - 5 44|b2c1 d3d4 c1b2 d4d5
02Mow|quieto|1950|r1b2rk1/p1p2ppp/2pp4/2b3B1/3Nq3/2P4P/PP3PP1/R2Q1RK1 b - - 0 12|c8h3 g2h3 e4g6 d1g4 c5d4 c3d4
00YjD|quieto|1963|8/8/2p5/5k2/3R2p1/1P1P2K1/2r5/8 w - - 0 38|d4c4 c2c4 d3c4 c6c5 b3b4 c5b4
001aK|quieto|1974|6k1/5p2/4p3/P1B5/2P4P/4Pnp1/Rb1rN3/5K2 b - - 1 33|d2e2 f1e2 g3g2 e3e4 f3d4 e2f2
01pSj|quieto|2012|8/5k2/8/2N1p1p1/1P2Pn1p/2P2P1P/5RP1/1r4K1 w - - 4 37|g1h2 f4h5 g2g3 h4g3 h2g2 g3f2
027Wr|quieto|2070|5k2/8/1b2P3/p2K4/1p3P1p/2p4P/P7/2B5 b - - 0 39|f8e7 f4f5 b6d8 c1g5 e7e8 f5f6 d8f6 g5f6
00iQC|quieto|2097|1k1r1b1r/4q3/QBpp4/4p3/4P2p/5p2/P5PP/4R1K1 b - - 0 28|d8d7 e1b1 d7b7 b6a7 b8c8 a6c6 e7c7 c6e8
00WoW|quieto|2118|8/4kppR/r1p1p2p/p3P2P/4P1P1/1pP1KP2/6B1/8 w - - 0 29|e3d2 a5a4 g2f1 a4a3 f1a6 a3a2
02ZzV|quieto|2150|8/7b/8/p7/2BNpn2/k1K1p3/P7/8 b - - 9 58|f4d3 c4b3 e3e2 d4c2
00pWF|quieto|2169|8/8/p3k3/1p1pP3/5P2/1P6/6K1/8 w - - 0 53|g2f3 a6a5 f3e3 a5a4 b3a4 b5a4 e3d4 a4a3 d4c3 d5d4 c3d4 a3a2
00U2C|quieto|2229|8/8/6RP/2p5/p1k1pP2/4P3/np1K4/8 w - - 0 48|g6b6 a2b4 b6b4 c4b4 d2c2 b4a3 h6h7 a3a2
03JWQ|quieto|2243|2r3k1/4ppbp/6p1/2B1P3/3P4/6P1/4bqBP/Q3R2K w - - 0 32|c5e7 e2f3 e1g1 c8c2 a1f1 f2f1 g1f1 f3g2
03Qjb|quieto|2276|4r2k/1R3pp1/1p1p1n1p/1P1P1Pn1/P4Q2/1B5r/2P3P1/6K1 w - - 2 35|b7b6 e8e1 g1f2 h3h1 b6b8 h8h7
00sKJ|quieto|2330|8/1P2pk2/R7/N1b2pp1/8/3K2P1/1r4P1/8 b - - 2 40|c5d6 a6d6 e7d6 a5c6 b2b7 c6d8 f7f6 d8b7
03Idr|quieto|2355|r1b2k1r/p1bp2p1/1pn4p/2p2q2/4N2N/1Q6/PP3PPP/R1B1R1K1 b - - 3 15|f5g4 e4g5 c7h2 g1h1
01zXC|quieto|2365|8/8/4kpp1/8/5PP1/5K2/8/8 w - - 1 52|f3g3 e6d5 f4f5 g6g5 g3f3 d5d4
03W0F|quieto|2373|3k4/p2P3N/3Rb3/5p2/8/P1p4P/r4PP1/6K1 w - - 0 38|d6e6 c3c2 e6e1 a2b2 g1h2 b2b1 e1e8 d8d7
038SM|quieto|2406|4r3/pp2r1pk/7p/3Rpq2/4R3/2N2p2/PP4PP/4Q2K w - - 0 28|g2f3 f5f3 h1g1 e7e6 h2h3 f3h3
03Sv8|quieto|2420|8/4k3/8/p4PP1/1bK4P/8/n1B5/8 b - - 0 53|a2c3 h4h5 c3e4 c2e4 b4d2 f5f6 e7e6 e4d5
02cZW|quieto|2439|6k1/6p1/3p1p2/4nQP1/1q2P3/8/5RK1/8 b - - 0 43|f6g5 f2c2 b4b7 c2c8 b7c8 f5c8
005ws|quieto|2459|8/8/5pp1/3K3p/3N2kP/8/8/8 w - - 2 62|d5e6 g6g5 h4g5 f6g5 e6d5 h5h4 d5e4 h4h3 d4f3 g4g3
03yEO|quieto|2616|r6k/6p1/4Q2p/p4N2/6n1/8/Pq3PPP/3R2K1 w - - 1 34|e6f7 b2f2 g1h1 a8g8 f5h6 g7h6
0LGVv|defesa|785|2k5/ppp5/2p3P1/5r1p/1P3p2/8/P4R2/6K1 b - - 0 33|f5g5 f2g2 g5g6 g2g6
0gtQf|defesa|843|8/8/8/8/6kp/4K3/5P2/8 w - - 0 74|f2f3 g4g3 f3f4 h4h3 f4f5 h3h2
0ryDc|defesa|881|1R6/1b3k2/p4p2/1p1p2np/8/P1P2P1P/1P5K/8 b - - 4 49|g5f3 h2g3 b7c6 g3f3
0CnxQ|defesa|903|8/2p5/1p1p1k2/p7/2P2PB1/PP6/3K4/1b6 b - - 2 46|b1f5 g4f5 f6f5 d2e3
0DWW4|defesa|903|8/1p6/2r2p2/7R/3k3P/6K1/6P1/8 b - - 0 50|c6c5 h5c5 d4c5 h4h5
0kSqr|defesa|910|3R4/Pp3kpp/4p3/8/8/4Br2/Pq3P1P/5K1R b - - 0 23|b2b1 f1g2 b1g6 g2f3
111Yn|defesa|912|8/2K5/5p2/4k3/1P2P3/3B4/3n4/8 b - - 2 55|d2e4 d3e4 e5e4 b4b5
0zut3|defesa|913|8/5k2/5p2/5P2/7K/8/8/8 b - - 2 74|f7e7 h4h5 e7f7 h5h6
08vmA|defesa|944|8/8/8/6p1/3k2P1/2p4P/2K2P2/8 w - - 1 52|c2d1 d4d3 d1c1 c3c2 c1b2 d3d2
0Vu1X|defesa|978|8/8/5k2/8/5N2/3K1P2/8/4q3 b - - 2 72|e1b4 f4d5 f6f5 d5b4 f5f4 d3e2
0842V|defesa|990|8/8/8/1p5k/1P2K3/1P2bp2/8/8 w - - 0 63|e4e3 h5g4 e3f2 g4f4
0KKVK|defesa|996|8/p7/1p6/2pk2pP/4Rn2/2P5/6P1/7K w - - 1 55|h5h6 d5e4 h6h7 f4g6
01Pkt|defesa|1021|8/p6p/6p1/1P2p3/Pk6/4KP2/6PP/8 w - - 4 34|e3e4 b4a4 e4e5 a4b5 f3f4 a7a5
00ZSZ|defesa|1039|3r4/6pp/pNnNpk2/1p6/3pR3/8/PPP2PPK/8 w - - 4 32|e4f4 f6e5 d6f7 e5f4 f7d8 c6d8
0039T|defesa|1092|1r5r/p3kp2/4p2p/4P3/3R1Pp1/6P1/P1P4P/4K2R w K - 1 25|d4a4 b8b1 e1f2 b1h1 a4a7 e7f8
01OYe|defesa|1098|3Q4/p5k1/1p2p1pn/1P1p1p1R/3P1P2/qN2r3/P1r3PP/R5K1 w - - 2 40|d8d7 h6f7 h5h7 g7h7
02W8D|defesa|1160|7R/8/8/p7/PpK4p/1P6/5bk1/8 w - - 0 78|h8h4 f2h4 c4b5 h4d8
02GkM|defesa|1168|1r1qkb1r/1p3ppp/4b3/p2pP3/P7/1Q6/1P3PPP/RNB2RK1 w k - 3 15|b1c3 d5d4 b3b5 e6d7 b5d3 d4c3
00O3h|defesa|1192|5k2/R3Rp2/6p1/1p5p/1P5K/2nr4/7P/8 b - - 7 43|d3d4 h4g5 c3e4 g5h6
01tnZ|defesa|1204|4R3/1p6/1Pp2k1K/5P2/P4r2/8/8/8 b - - 4 50|f6f5 e8f8 f5e4 f8f4 e4f4 a4a5
004LZ|defesa|1215|8/7R/5p2/p7/7P/2p5/3k2r1/1K2N3 w - - 3 48|e1g2 c3c2 b1a2 c2c1q h7d7 d2e2
02PPX|defesa|1233|6k1/1p2npp1/p4bqp/8/P7/4BN1P/1P3PP1/3Q2K1 b - - 0 26|f6b2 d1d8 g8h7 d8e7 g6b1 g1h2
02F5u|defesa|1370|8/5k2/4p3/6Kp/3P4/5P2/8/8 b - - 0 44|f7g7 g5h5 g7f6 h5g4
01Jpm|defesa|1398|3R4/8/p5pp/2B5/5b1P/P3p3/8/3K1k2 w - - 2 46|d8f8 e3e2 d1c2 e2e1q f8f4 f1g2
00InW|defesa|1455|8/2p5/pp1p4/3PnN2/PPP1Pp2/5P1p/5K1k/8 b - - 3 46|e5f3 f2f3 h2g1 f3f4 h3h2 f5g3
01Btz|defesa|1458|2r1k2r/1p2bppp/1q1p4/p2Pp1P1/5n1P/1N3P2/PPPQ4/2KR1B1R w k - 0 17|a2a4 b6b3 f1b5 e8f8
00G81|defesa|1488|3r4/5k2/p4Pp1/2pK2Pp/2R5/P7/8/8 w - - 7 51|d5c5 d8c8 c5d4 c8c4 d4c4 h5h4
01IdQ|defesa|1615|Q3r3/1P6/KP1q4/5k2/8/8/8/8 b - - 0 72|d6d8 a8d8 e8d8 a6a7
00Cqg|defesa|1633|2rr2k1/pp4bp/4qpp1/3Pp3/8/4Q2P/4B1P1/2RR3K b - - 0 26|c8c1 d5e6 d8d1 e2d1 c1d1 h1h2
00XZR|defesa|1663|8/2p5/p1n5/1pP1p2k/1P1p4/P2P3P/5P2/R4KRq b - - 9 34|h1h3 f1e2 e5e4 g1h1 e4d3 e2d2
002Uy|defesa|1666|8/8/1p6/k7/P1R5/1K5r/8/8 w - - 26 64|c4c3 h3c3 b3c3 a5a4 c3b2 a4b4
00veX|defesa|1674|1r3rk1/p4p2/2pq3p/4p1p1/4Pnb1/2PB1PB1/P1Q3PP/3R1RK1 b - - 0 18|d6c5 g3f2 c5a3 f3g4 b8b2 c2c1
01NZA|defesa|1711|8/p7/6p1/P1KR1k1p/1P2r3/8/8/8 b - - 2 52|e4e5 d5e5 f5e5 b4b5
00xHQ|defesa|1731|1r4k1/5p1p/3R2p1/1qN5/3Qp3/7P/5PPK/1r6 b - - 0 35|b1b4 d6d8 b8d8 d4d8 g8g7 c5d7
0165r|defesa|1768|8/7r/2R4P/6k1/4p3/8/4KP2/8 b - - 4 51|h7h6 c6h6 g5h6 e2e3 h6g5 e3e4 g5f6 e4f4
00CMj|defesa|1771|7R/8/8/6p1/2p1p1k1/2PbK2p/P7/8 w - - 4 71|e3f2 e4e3 f2e3 g4g3
00hA5|defesa|1819|6n1/2p3k1/1p1p2P1/p2P1K1P/P1P5/1P6/8/8 b - - 2 53|g8h6 f5e6 h6g8 e6d7
00dwJ|defesa|1822|2r5/2r3k1/p1q1b1pp/3pn3/3R4/4P1N1/PQ4PP/R5K1 b - - 7 32|c6c1 a1c1 c7c1 g3f1
013Kj|defesa|1839|2r2rk1/pp2qp2/4p3/3p2P1/3P4/P1N4Q/1PP5/1R4K1 b - - 0 30|e7g5 g1h1 g5g6 b1g1 g8g7 g1g6
01M1X|defesa|1891|4r3/4bpkp/3p2pN/4P1P1/1p2qn1P/5N2/1P1Q1P2/3R2K1 w - - 0 30|e5d6 e4f3 d2d4 f7f6
01Amj|defesa|1892|8/8/8/2p1K3/p7/Bk6/8/8 w - - 1 54|a3c1 a4a3 c1a3 b3a3 e5d5 a3b4
00VNr|defesa|1954|5rk1/npp3p1/p3pr1p/2b5/3NR3/4B2P/PPP2PP1/R5K1 w - - 5 22|e4e6 c5d4 e6f6 d4f6 e3a7 b7b6
00xDW|defesa|1956|7k/5Bp1/3p3p/8/4P1n1/r1rP4/6PP/1R1R2K1 b - - 0 36|c3d3 d1d3 a3d3 f7g6
00eTD|defesa|1977|r1bq1r2/2p2p1k/pb1p1pnp/1p2p2Q/1P2P2N/P1PP1N2/B4PPP/R4RK1 w - - 6 17|a2f7 g6f4 f7g6 h7g7 h4f5 c8f5
01312|defesa|1996|8/pp6/8/2pp1k1P/8/2P3K1/PP6/8 b - - 0 39|d5d4 c3d4 c5d4 g3f3
016Ju|defesa|2040|4Rbk1/p4p1p/6p1/8/1PQ5/2P3NP/2rq1PP1/6K1 w - - 1 31|g3e4 c2c1 g1h2 d2f4 g2g3 f4f3 e8f8 g8f8 c4c5 f8g8
00DKr|defesa|2120|3r1k2/2p1R3/p2p2n1/1p6/1P1P2Q1/7P/5qPK/3R4 w - - 2 42|d1e1 g6e7 e1e4 f8e8
00ZvN|defesa|2166|8/8/8/4kppp/8/4KPPP/8/8 b - - 0 35|f5f4 g3f4 g5f4 e3d3 e5f6 h3h4
00JtR|defesa|2201|1rbk3r/3qp1b1/p3p1Bp/1N1P2p1/8/P5P1/1P2Q1P1/R3K2R w KQ - 2 23|d5e6 d7b5 e2d2 d8c7 a1c1 c7b7 g6e4 b7a7
040za|defesa|2207|3r4/p3kpQp/6pP/3q4/1P3R2/P5P1/3prP2/2R3K1 w - - 0 36|c1c7 e7d6 g7f6 d6c7
037u7|defesa|2212|r1b1kb1r/pp3ppp/1qnppn2/2p5/4P3/2NPBN2/PPPQBPPP/R3K2R b KQkq - 1 7|b6b2 a1b1 b2a3 c3b5 a3a2 e1g1
04iQq|defesa|2235|8/pp1b4/2p5/3p4/3P1ppk/2P5/PPB2KPP/8 w - - 2 34|g2g3 h4h3 f2g1 f4g3 h2g3 h3g3
02ph8|defesa|2321|r4r2/2p2qk1/2Pp2p1/p2PP1Q1/6n1/P5Nb/3R1BpP/4R1K1 b - - 0 32|g4f2 g3h5 g7h8 h5f6
041Ts|defesa|2322|8/p7/2p2ppk/1q6/2nP2P1/2pR4/PP2Q3/1K6 w - - 1 34|d3h3 h6g5 b1c2 c4a3 b2a3 b5e2
03nTL|defesa|2406|8/8/8/5p2/8/3k1K2/3np3/R7 w - - 2 75|f3f4 d2b3 a1b1 b3d4
063S6|defesa|2444|r4rk1/pbpn2p1/1p1b1p1p/3P3q/4Q3/1P1B1N2/PB3PPP/R3R1K1 b - - 3 18|b7d5 e4h7 g8f7 f3h4
04ktP|defesa|2502|8/R7/2k1K3/3p4/P2P4/1rp5/8/8 w - - 0 57|a7a6 b3b6 a6a5 c6c7
05ZV5|defesa|2510|8/8/3k4/1P2pppp/2K5/5PP1/7P/8 b - - 0 36|h5h4 g3g4 e5e4 g4f5 e4f3 c4d3
03q1Y|defesa|2529|r1b1kb1r/pp1ppppp/1qn2n2/8/3P1B2/5N2/PPPN1PPP/R2QKB1R b KQkq - 6 6|b6b2 d2c4 b2b4 c2c3 b4c3 f4d2
05F1i|defesa|2553|rnb2rk1/pppp1ppp/8/4P3/2B1n2q/1Q4P1/PB3P1P/R3K1NR b KQ - 0 11|e4g3 f2g3 h4e4 e1f2
0R4Wv|final-peoes|900|8/3k4/3P2p1/p3Kp2/P6P/8/8/8 b - - 0 49|f5f4 e5f4 d7d6 f4g5 d6e7 g5g6
0NHe8|final-peoes|922|8/5p2/3k1P2/6P1/1p6/1K6/8/8 w - - 1 55|g5g6 f7g6 f6f7 d6e7 f7f8r e7f8
0E24B|final-peoes|933|8/8/1P1k4/3P2p1/5p2/5K2/8/8 w - - 3 46|b6b7 d6c7 d5d6 c7b7 d6d7 b7c7 d7d8r c7d8
0jDS8|final-peoes|934|8/p7/1k6/5K2/1pp5/6P1/PP6/8 w - - 0 44|g3g4 c4c3 b2c3 b4c3 g4g5 c3c2
0PsSS|final-peoes|936|8/4Kpp1/p7/1p3P2/8/Pk6/1P3P2/8 b - - 12 38|b3b2 e7f7 b2a3 f7g7 b5b4 f5f6 b4b3 f6f7 b3b2 f7f8q
0eYhk|final-peoes|957|8/8/2P1k3/7p/p2p3K/P7/5P2/8 w - - 1 45|c6c7 e6d7 c7c8r d7c8
0Corw|final-peoes|959|8/8/2k1pppp/p1P5/P2K1PPP/8/8/8 b - - 0 37|e6e5 f4e5 f6e5 d4e5 c6c5 e5f6
0YAmE|final-peoes|959|8/p7/pkp5/8/2PK4/P7/8/8 b - - 5 44|b6a5 d4c5 a5a4 c5c6
0m8LN|final-peoes|974|8/8/p2k1p2/Pp1p1Pp1/1P1K3P/2P5/8/8 w - - 0 49|h4g5 f6g5 f5f6 d6e6 f6f7 e6f7
0U3YG|final-peoes|984|8/5Pk1/6P1/p3p3/Ppp3K1/1P6/8/8 w - - 0 54|b3c4 b4b3 f7f8q g7f8 c4c5 b3b2
0coVo|final-peoes|985|8/7p/8/6P1/3K4/1k6/8/8 b - - 2 57|b3b4 d4e5 b4c3 e5f6 c3d3 f6g7
0J2sb|final-peoes|986|8/8/8/4KpPk/1p5P/8/8/8 w - - 0 45|e5f5 b4b3 g5g6 b3b2 g6g7 b2b1q
04WyJ|final-peoes|1071|8/6p1/p3p2p/k3P2P/P1K3P1/8/8/8 b - - 0 36|a5a4 c4c5 a6a5 c5d6 a4b3 d6e6
040wH|final-peoes|1137|8/8/1p1k1K2/p1p5/P1P5/1P6/8/8 w - - 12 49|f6f7 d6e5 f7e8 e5d4 e8d7 d4c3 d7c6 c3b3
05yZP|final-peoes|1159|1k6/8/2K1p1p1/3pPp1p/2p2P1P/P1P3P1/8/8 w - - 10 51|c6d6 d5d4 c3d4 c4c3 d6e6 c3c2
05HkP|final-peoes|1178|8/p7/1p6/3K4/8/P1P5/1P1k4/8 w - - 6 46|b2b4 d2c3 d5c6 c3b3 b4b5 b3a3
06POa|final-peoes|1254|8/8/3k2pp/2p2p2/2K2P2/1P4PP/8/8 w - - 0 47|g3g4 f5g4 h3g4 h6h5
02WmK|final-peoes|1333|8/8/2p5/P7/kP6/3K1p2/8/8 b - - 1 50|a4b4 a5a6 f3f2 d3e2 b4c5 a6a7
02GOf|final-peoes|1335|8/8/5kp1/1p3p2/p1p2P1p/P1P1KP1P/1P6/8 b - - 4 46|g6g5 f4g5 f6g5 f3f4 g5g6 e3d4
01Uvy|final-peoes|1374|8/7p/6p1/8/3k1KPP/8/8/8 b - - 0 50|d4d5 f4g5 d5e4 g5h6
021cc|final-peoes|1375|8/8/2p1k1p1/p2pP3/P2K1PP1/8/8/8 w - - 0 39|d4c5 g6g5 f4g5 e6e5
07J24|final-peoes|1380|8/5pp1/7p/2kpPP2/8/4K1P1/7P/8 w - - 5 47|e5e6 f7e6 f5e6 c5d6 e6e7 d6e7
07VUw|final-peoes|1382|8/6pp/2p5/p4kPK/1p5P/1PP5/8/8 w - - 0 36|c3b4 a5b4 g5g6 h7g6
05rN9|final-peoes|1388|8/8/pp6/2p1pk1P/6p1/P5K1/1PP5/8 b - - 2 37|e5e4 h5h6 f5g6 g3g4 e4e3 g4f3 e3e2 f3e2
05vCQ|final-peoes|1430|8/8/2p2k1p/1p6/3K3P/8/P7/8 b - - 2 47|f6f5 d4c5 h6h5 c5c6 b5b4 c6c5
03hQh|final-peoes|1452|8/1pp4p/8/P1P2k2/8/2P5/4K3/8 b - - 0 46|f5e6 c5c6 b7c6 a5a6
053O1|final-peoes|1466|8/6pp/8/P7/1P6/3kp1P1/6K1/8 w - - 1 39|g2f1 d3d2 f1g2 e3e2
06PHz|final-peoes|1498|8/8/P1p5/2P5/2P1Pk1p/7p/6p1/6K1 w - - 1 43|a6a7 f4g3 e4e5 h3h2
03wEu|final-peoes|1506|8/6p1/5p2/5Pk1/3K4/4P3/8/8 w - - 3 50|d4e4 g5g4 e4d3 g4f5
060Kj|final-peoes|1635|8/8/4k3/6P1/pp2K3/8/1P6/8 w - - 0 42|g5g6 a4a3 g6g7 e6f7 g7g8q f7g8 b2a3 b4a3 e4d3 a3a2
01AIF|final-peoes|1647|8/8/2p4K/1p3kp1/1P6/2P5/7P/8 w - - 0 52|h2h3 g5g4 h3g4 f5g4
04Hbf|final-peoes|1654|8/5k2/1pp5/p2p4/P2Pp2P/2P1P1K1/2P5/8 w - - 0 38|g3g4 b6b5 a4b5 c6b5
05jkz|final-peoes|1663|8/8/8/8/3p4/3k1P2/1K6/8 w - - 0 62|b2c1 d3e2 c1c2 d4d3
005gP|final-peoes|1724|8/8/3p4/2kP4/1p4P1/2pK4/P7/8 w - - 1 42|g4g5 c5d5 g5g6 d5e6 g6g7 e6f7 a2a4 b4a3 g7g8r f7g8
06FcT|final-peoes|1749|8/8/p1p1k1pp/2P5/PP6/5P1P/5P2/6K1 w - - 1 40|g1f1 e6d5 f3f4 d5c4 f1e2 c4b4 e2f3 b4c5
00MDy|final-peoes|1789|8/pp6/2p1k3/2Pp2pp/1P1P1p2/P2K1P2/6PP/8 w - - 0 42|g2g3 f4g3 h2g3 h5h4 g3h4 g5h4
04AeM|final-peoes|1814|8/p7/6p1/2ppk1Pp/7P/1PP1K3/P7/8 b - - 0 36|e5f5 b3b4 c5b4 c3b4
00qb9|final-peoes|1844|8/8/3k4/1p6/1Pp1K3/2P5/8/8 b - - 2 54|d6c6 e4e5 c6d7 e5d5
03zgW|final-peoes|1871|8/8/p5p1/2pk1p1p/5P1P/1PP1K1P1/8/8 w - - 1 35|e3d3 c5c4 b3c4 d5c5
012wW|final-peoes|1908|8/8/7p/7P/2k2Kp1/6P1/8/8 b - - 5 46|c4d5 f4f5 d5d4 f5g6
00FND|final-peoes|1915|8/1P6/8/7p/3P4/3k1p1P/4p3/3K4 w - - 0 49|d1e1 d3e3 h3h4 f3f2
01WwV|final-peoes|1916|8/8/8/3KPk2/p7/1pP5/1P6/8 w - - 0 45|d5d6 a4a3 e5e6 a3b2 e6e7 b2b1q
02v2E|final-peoes|1938|8/6p1/8/3K2k1/5p2/5PP1/8/8 w - - 0 43|g3g4 g5h4 g4g5 h4g3 g5g6 g3f3
00aa9|final-peoes|1957|6k1/7p/6p1/5p2/5PP1/7P/1p6/1K6 w - - 0 42|b1b2 f5g4 h3g4 h7h5 g4h5 g6h5
011LP|final-peoes|2063|8/2k4p/p3Pp2/1p6/1P1Kp3/P7/6PP/8 b - - 1 36|f6f5 g2g4 f5g4 d4e4
04OgJ|final-peoes|2063|8/8/8/p3p1k1/P2p2P1/5P2/4K3/8 w - - 4 49|e2e1 e5e4 f3e4 g5g4
03rAq|final-peoes|2064|8/8/4p3/1pPp1k1p/p1p4P/P1P1PK2/1P6/8 b - - 0 41|e6e5 e3e4 d5e4 f3e3
01QV2|final-peoes|2073|8/pp6/4k3/P4p2/1PP2K2/8/8/8 w - - 1 50|b4b5 e6d6 f4f5 d6c5 f5e6 c5c4 b5b6 a7b6
02GZ7|final-peoes|2227|8/p6p/1p5K/2k5/8/2P5/PP6/8 w - - 4 53|h6h7 c5c4 h7g6 c4d3 c3c4 d3c4
03QZ3|final-peoes|2250|8/1k3p2/2p2p1p/2P1p2P/2K1P1P1/5P2/8/8 b - - 1 43|b7a6 f3f4 e5f4 e4e5 f4f3 c4d3 f6e5 g4g5
00lex|final-peoes|2286|8/8/1p6/p1p2kPp/P6P/5K2/8/8 b - - 2 43|b6b5 a4b5 a5a4 b5b6 a4a3 b6b7 a3a2 b7b8q a2a1q b8c8 f5g6 c8g8
01cxM|final-peoes|2289|8/4k3/2p3p1/1pP1ppP1/1P1P1P2/3K4/8/8 w - - 0 58|d3e3 e5f4 e3f4 e7e6 f4f3 e6d5
071Sl|final-peoes|2350|8/8/6p1/4kpP1/p2p4/P1P2KP1/8/8 w - - 0 44|c3d4 e5d4 f3f4 d4d5 g3g4 f5g4
01JUS|final-peoes|2355|8/2k4p/2P1Kpp1/8/5P2/8/7P/8 b - - 1 48|f6f5 e6d5 g6g5 f4g5 f5f4 d5e4 c7c6 e4f4
0AF6G|final-peoes|2413|8/4k3/pp4p1/2p1Kp1p/P1P2P1P/1P6/8/8 b - - 0 33|e7f7 a4a5 b6a5 e5d5 g6g5 f4g5 f5f4 d5e4
05XCO|final-peoes|2420|8/8/2k5/2P2ppp/2K1p3/6PP/5P2/8 b - - 0 36|g5g4 h3g4 f5g4 c4d4 e4e3 d4e3
08q3O|final-peoes|2439|8/5p2/6p1/p1k1P1Pp/1p3P1P/1P1K4/8/8 w - - 1 40|f4f5 g6f5 e5e6 c5d6 e6f7 d6e7
09L17|final-peoes|2549|8/8/1p1P1k2/p4P1p/1P2K3/8/8/8 b - - 0 55|a5b4 e4d5 b4b3 d6d7 f6e7 d5c6 b3b2 f5f6 e7f7 d7d8q b2b1q d8e7 f7g6 e7g7 g6f5 g7h7 f5f6 h7b1
02MZc|final-peoes|2571|8/2p5/p2k1p2/2p1p1p1/1PP1P1P1/P3KP2/8/8 w - - 0 40|e3d3 c5b4 a3b4 d6c6 d3c3 c6b6 b4b5 a6b5
0AzWN|final-peoes|2588|8/8/5kp1/p2p1p1p/P2P1K1P/8/6P1/8 b - - 0 48|f6f7 f4e5 f5f4 e5d5 g6g5 d5e4
01xzs|final-torres|742|r5k1/2R3pp/p7/4Pp2/1P3P2/4P3/1P3P1r/R4K2 w - - 1 28|c7c6 h2h1 f1g2 h1a1
00gNl|final-torres|820|6k1/5R2/pp4p1/2p4p/7P/1P1r4/P3r1PK/5R2 b - - 0 38|d3d2 f7f8 g8h7 f1f7 h7h6 f8h8
02Pxu|final-torres|839|6k1/R7/6K1/7P/8/6p1/8/7r b - - 3 58|g3g2 a7a8
04xSr|final-torres|853|8/5k2/4r3/3K4/8/8/8/7R b - - 20 64|f7e7 h1h7 e7f6 h7h6 f6g5 h6e6
04WhM|final-torres|931|8/5p2/3p3p/8/4p1P1/2k1P3/r1P1KP2/2R5 w - - 1 39|f2f3 a2c2 c1c2 c3c2
00yHW|final-torres|965|8/1p4r1/PR6/6pk/8/6PP/6K1/8 b - - 0 40|b7a6 g3g4 h5h4 b6h6
01QgT|final-torres|965|8/8/p1pk1R2/1pp1rp2/8/1P1K4/P1P5/8 b - - 1 36|d6d5 c2c4 b5c4 b3c4
04PCA|final-torres|973|8/2R4p/6pk/5p2/1rBP1KPP/4PP2/8/2r5 b - - 0 41|b4c4 g4g5 h6h5 c7h7
05hU2|final-torres|984|7k/6p1/6K1/RP2rN2/p7/6P1/r7/8 b - - 2 56|e5f5 a5a8 f5f8 a8f8
030o8|final-torres|987|5r1k/6p1/p1R5/1p4PP/6R1/P7/5rK1/8 w - - 0 39|g2g3 f8f3 g3h4 f2h2
069H6|final-torres|990|3r2k1/3P1pp1/1r5p/8/8/8/6PP/2RR3K b - - 0 34|b6b7 c1c8 b7d7 c8d8 d7d8 d1d8
06IK9|final-torres|993|8/3k4/p1p2rp1/2Pp1P1p/PP2pKPP/4P3/8/6R1 w - - 0 38|g4g5 f6f5 f4g3 f5f3 g3g2 f3e3
00oYS|final-torres|1000|4K3/4P1k1/8/8/8/8/2p1R3/2r5 w - - 10 59|e8d7 c1d1 d7e6 c2c1q
008tL|final-torres|1041|8/7k/pR5p/3p4/5r2/2P1p2P/P5P1/6K1 w - - 0 40|b6a6 e3e2 a6e6 f4f1
02hRj|final-torres|1090|8/R2P4/p4p2/3rk1p1/8/8/6P1/5K2 b - - 2 42|a6a5 a7a5 d5a5 d7d8q
01a8M|final-torres|1166|8/p2R1pkp/1p1R4/8/4PP1K/2r3rP/P7/8 w - - 13 34|d7a7 g3h3 h4g5 c3g3 g5f5 h3h5
02CNX|final-torres|1171|8/5k2/1p4p1/1R4P1/r1K4P/8/8/8 w - - 11 58|c4d5 a4a5 b5a5 b6a5
0048h|final-torres|1175|4r3/p5k1/2p2R1p/2Pp4/1P1pr1P1/P6P/8/3R3K w - - 1 35|f6c6 e4e1 d1e1 e8e1 h1g2 d4d3
00eGd|final-torres|1237|7R/8/p2kp3/2r4p/p4K2/6PP/P7/8 b - - 3 39|d6d5 h8h5 e6e5 h5e5
02IhF|final-torres|1251|4r3/1p3p2/1p6/3p1kP1/2pP3P/P1P2K2/1P2p3/4R3 w - - 0 34|e1e2 e8e2 f3e2 f5g4 g5g6 f7g6
01V7x|final-torres|1361|4kr2/1R6/p1pKP3/P1r2P2/8/8/8/8 b - - 1 49|c5f5 b7b8
01CxB|final-torres|1370|4k3/R5R1/5pKp/1Pp3r1/8/6P1/4p2P/8 w - - 3 53|g6f6 g5g7 f6g7 e2e1q
01LsE|final-torres|1388|8/8/5pkp/8/P4rPp/1P5P/r4P2/1R1R1K2 w - - 4 37|b3b4 f4f2 f1g1 f2g2 g1h1 g2h2
02KwH|final-torres|1399|r5k1/4r1pR/3pNPP1/8/1pp1P3/p7/2P5/1K6 b - - 0 38|e7e6 f6f7 g8f8 h7h8 f8e7 h8a8
00Kbj|final-torres|1421|8/8/6p1/PR3p2/1P3k2/7P/r5P1/7K w - - 1 39|h3h4 f4g3 b5d5 a2a1 d5d1 a1d1
00X0Q|final-torres|1443|6R1/8/8/8/1KP5/3r4/PP3kp1/8 w - - 3 52|c4c5 d3g3 g8g3 f2g3 c5c6 g2g1q
0135i|final-torres|1464|8/6Rr/7P/3p4/2pk1p2/3b3R/6PK/8 w - - 6 57|h3d3 c4d3 g7h7 d3d2 h7f7 d2d1q
00pBn|final-torres|1481|7R/8/8/P5p1/5k2/1KP3r1/7p/8 b - - 1 51|g3g2 a5a6 g2e2 a6a7
00X2j|final-torres|1514|8/5KP1/R1k5/8/2pp4/8/8/6r1 b - - 1 50|c6c5 a6g6 g1g6 f7g6 d4d3 g7g8q
00XTV|final-torres|1558|8/2k4p/p2p2p1/2pP1p2/2P4P/3K4/P2R1PP1/4r3 w - - 0 28|d2e2 e1e2 d3e2 c7b6 e2f3 b6a5 a2a3 a5a4
00n76|final-torres|1610|8/8/7p/1P1R3P/8/2k5/3p3r/3K4 w - - 3 49|b5b6 h2h1 d1e2 h1e1
00axT|final-torres|1636|3R4/8/8/5p2/8/3p3P/1k2rPP1/3K4 b - - 25 48|e2f2 d8d3 f2g2 d3d2 g2d2 d1d2
00Qlc|final-torres|1649|8/5R2/P7/2p1r3/2Pp2k1/3K4/5p2/8 b - - 1 54|e5f5 f7f5 g4f5 d3e2 f2f1q e2f1
00Qqp|final-torres|1673|6k1/8/p3P1p1/8/8/2P3PP/1r5r/R3RK2 w - - 0 46|e6e7 h2h1
01AcF|final-torres|1757|8/6k1/4pRP1/3pPp2/2r2K2/2P5/8/8 w - - 1 43|f4g3 c4g4 g3f3 g4g6
00FPo|final-torres|1766|7R/1K3p2/6k1/PP4p1/8/6rp/8/8 b - - 2 47|g5g4 a5a6 h3h2 h8h2
00lHu|final-torres|1801|8/p7/6P1/4p3/R4pK1/1r2k2P/8/8 b - - 0 47|f4f3 g6g7 b3b8 a4a3
02mSD|final-torres|1803|8/6pp/p2kP3/3Pr1p1/PPr5/3R4/5KPP/3R4 w - - 3 40|d3e3 c4c2 f2f3 g5g4 f3g3 e5e3
02Gyp|final-torres|1872|8/4k3/5R1K/4r1p1/6P1/8/8/8 w - - 0 63|f6f5 e5f5 g4f5 e7f6 h6h5 f6f5
02G2S|final-torres|1875|7R/1P3k2/6p1/5p1p/1r3K1P/8/6P1/8 w - - 5 52|f4g5 f7g7 h8g8 g7g8 b7b8r b4b8
01H6V|final-torres|1952|8/RR4pk/6r1/7p/P3KP1P/4P1P1/1pr5/8 w - - 0 50|e4f3 c2c7 b7b2 c7a7
02H9Q|final-torres|1965|8/5pk1/5p2/5P2/6P1/3pR3/2pKp3/8 w - - 4 51|e3e7 g7h6 e7e4 h6g5
00D12|final-torres|2044|8/6pp/8/3kP3/1p1P2P1/rPpK3P/4R3/8 b - - 1 39|a3b3 e5e6 c3c2 d3c2 b3c3 c2d2
02waj|final-torres|2136|8/6R1/8/4PK2/8/r7/5kp1/8 w - - 0 51|e5e6 a3f3 f5e5 f3g3 g7g3 f2g3 e6e7 g2g1q
00Ac7|final-torres|2144|8/2p1pk1p/Pp4p1/8/p1P2P2/3r2P1/3PR2P/3K4 b - - 1 33|a4a3 a6a7 d3d8 e2e3 a3a2 e3a3
00slx|final-torres|2148|8/6r1/3kpRp1/6Pp/3K1P1P/8/8/8 b - - 0 61|d6e7 d4e5 g7g8 f6e6 e7f7 f4f5
0125B|final-torres|2157|8/1p6/1Pr2P2/1Rp3K1/3p4/4k3/8/8 b - - 0 44|c6f6 g5f6 c5c4 b5e5
01RKd|final-torres|2199|8/8/r3p1R1/4K2p/5P2/5kP1/8/8 b - - 6 40|a6b6 f4f5 b6b5 e5e6
08UfW|final-torres|2206|8/5p2/4pk1p/6p1/2pPP1P1/5PP1/3RK3/6r1 w - - 1 45|d4d5 g1g2 e2e3 g2d2 e3d2 e6d5 d2e3 f6e5
06veZ|final-torres|2216|5R2/8/kp6/p3K1P1/Pr3p2/8/8/8 b - - 4 54|b4a4 g5g6 f4f3 g6g7
03uRJ|final-torres|2257|3r1r2/p5k1/2p4R/1pp2pK1/4N3/8/PPP5/7R b - - 1 27|f5e4 h6g6 g7f7 h1h7 f7e8 g6e6
08BGP|final-torres|2302|8/5p2/1R1Ppkp1/8/1p6/4KP2/3r2P1/8 b - - 5 41|d2g2 b6b8 g2g5 d6d7
02xQE|final-torres|2411|8/8/3p1k2/R2P4/1pPK4/2r5/8/8 b - - 2 47|f6f5 a5a6 c3c1 a6d6 b4b3 d6b6
03mcu|final-torres|2442|r7/P4R2/3p4/8/2P5/5p2/P3k2K/8 w - - 0 61|h2g1 a8a7 f7a7 f3f2 g1h2 f2f1q
01W7X|final-torres|2480|8/1R6/p1r1k3/2P2p2/1P6/1K6/3R4/r7 b - - 2 48|a6a5 d2e2 e6f6 b7b6
07joG|final-torres|2503|4R3/6p1/2K4p/8/4p3/3p1k2/5P1P/8 w - - 2 52|e8d8 f3f2 c6c5 e4e3 d8d3 e3e2 d3d7 e2e1q
04yi1|final-torres|2513|R7/7k/5K2/4P3/6r1/7p/8/8 w - - 0 51|a8a3 g4g6 f6f7 h3h2 a3h3 g6h6 h3h2 h6h2 e5e6 h2f2
02sYm|final-torres|2547|8/8/4pk1p/ppr2pp1/3R4/P1P2PP1/1P2K2P/8 b - - 0 35|c5d5 d4d5 e6d5 e2e3 f6e5 f3f4
09HXJ|final-torres|2597|8/4k1p1/1p6/p1p2PP1/P2p2K1/1P3R2/8/4r3 b - - 7 38|e1e3 f3e3 d4e3 g4f3 b6b5 a4b5
070A2|final-torres|2692|8/5p2/R5p1/P6p/5PkP/6P1/6K1/r7 w - - 6 54|a6a8 a1a2 g2f1 g4g3 a8a7 a2f2 f1e1 f2f4
02QUU|final-menores|734|4k3/4bppp/pp6/4P3/P2PP3/6P1/5K1P/2B5 w - - 3 28|f2e3 e7g5 e3e2 g5c1
03iwX|final-menores|748|8/8/8/KP6/4kp1P/8/4bP2/8 b - - 0 49|e4f3 b5b6 e2d3 b6b7
0EkC2|final-menores|748|8/3b1ppp/8/2p1p1k1/2P1P3/3PK3/6PP/3B4 w - - 7 34|e3f3 d7g4 f3e3 g4d1
08dpJ|final-menores|840|5k2/4n1p1/p1p2pP1/N1Pp3P/1P1K4/8/1P6/8 w - - 4 54|a5c6 e7c6 d4d5 c6b4
00HIV|final-menores|847|8/8/1p1k1n1p/4p3/1PP2pp1/3K4/3N1PPP/8 b - - 3 37|h6h5 d2e4 f6e4 d3e4
0CgNC|final-menores|889|8/5kp1/1p4p1/3pn1K1/6P1/1P6/P3N2P/8 w - - 0 29|e2f4 e5f3
00FON|final-menores|911|1k6/8/8/6p1/1pp5/p4PP1/N1P4P/7K w - - 0 38|h2h4 b4b3 c2b3 c4b3
05gLk|final-menores|916|8/8/4kn1N/1K1p4/3P2p1/5pP1/5P2/8 w - - 1 55|b5c5 f6e4 c5c6 e4f2
06H7K|final-menores|942|8/1p4b1/p5P1/2P4K/PP6/2Pk4/8/8 b - - 0 45|d3c3 b4b5 a6b5 a4b5
05hfp|final-menores|972|8/4N2p/5P2/6p1/6n1/5k1K/7P/8 w - - 0 51|f6f7 g4f2
04Wmv|final-menores|980|8/2B4p/p1p1kPp1/3p2P1/1P1P1K2/P7/8/7b b - - 18 53|h7h6 g5h6 g6g5 f4g5
0GpXg|final-menores|993|8/5k2/2pK4/1b1p1P2/pP1Bp3/P7/1P6/8 w - - 10 47|d6d7 c6c5 d7d6 c5d4
01tfG|final-menores|1005|8/8/6p1/1p1k1p1p/1Pn2P1P/2K5/2N2P2/8 w - - 6 46|c2e3 c4e3 f2e3 d5e4 c3d2 e4f3
02zve|final-menores|1020|8/8/8/P1k3p1/1N1p4/3K1p1P/8/8 w - - 2 53|b4c2 f3f2 d3e2 d4d3 e2d3 f2f1q
00Af3|final-menores|1132|8/8/2B2p1p/P4Pp1/3p1kP1/1b1Pb2P/8/4K3 b - - 0 50|f4g3 a5a6 b3c4 a6a7
02YZr|final-menores|1134|1bK5/pP3p2/B7/1P4p1/6k1/7p/8/8 b - - 1 43|h3h2 c8b8 h2h1q b8a7 h1d1 b7b8q
071vO|final-menores|1144|8/8/5p1N/6pP/4n1P1/1p6/5k2/2K5 b - - 2 66|f2g3 h6f5 g3g4 h5h6 g4f5 h6h7
0240A|final-menores|1170|3b4/3P1k2/2pB4/1p1b2p1/2pK2B1/2P5/P4P2/8 w - - 2 47|d4e5 d8f6 e5f5 d5e6 f5e4 e6g4
018Iz|final-menores|1265|8/3P4/8/1kP2pbP/8/5K2/8/8 b - - 0 51|b5c5 h5h6 c5c6 h6h7 c6d7 h7h8q
03yVQ|final-menores|1315|3B4/3k1p2/bP4p1/3pPp1p/3P1K1P/6P1/8/8 w - - 2 58|f4g5 d7d8 g5f6 d8e8 e5e6 f7e6
070Gp|final-menores|1330|4B3/P4p1p/6p1/2pb4/2p5/2K2k1P/8/8 b - - 0 42|f3g3 e8f7 d5f7 a7a8q
02kCY|final-menores|1337|8/8/8/7p/p1b5/P5kP/2p3P1/2B3K1 b - - 7 46|g3h4 g1h2 c4f1 g2g3
05R52|final-menores|1368|2K5/7p/3Pk1p1/1N2np2/p7/2P3P1/5PP1/8 w - - 0 40|c3c4 e5c4 d6d7 c4b6 c8b7 b6d7
04pqI|final-menores|1392|8/2p3pp/N1p3p1/3k4/8/nP5P/2P2PP1/3K4 b - - 0 33|a3b5 c2c4 d5d6 c4b5
01vsS|final-menores|1444|8/2p5/1p1p1Pk1/p1nP2N1/P1P2K2/8/8/8 w - - 2 48|g5e6 c5e6 d5e6 g6f6
03HtZ|final-menores|1451|8/8/3k1p2/p1pBpKp1/1pP3P1/1P3P2/Pb6/8 w - - 17 52|f5f6 e5e4 f6f7 e4e3
01RWL|final-menores|1481|8/1B1K4/p4k2/8/1P4p1/5p2/P7/8 w - - 0 46|b7a6 g4g3 b4b5 g3g2 b5b6 g2g1q
02SGK|final-menores|1518|4k3/2P2p2/b2K1P2/P6p/5P1P/8/8/8 b - - 0 46|a6c8 d6c6 c8a6 c6b6 e8d7 b6a6
001cr|final-menores|1559|8/3B2pp/p5k1/2p3P1/1p1p1K2/8/1P6/8 b - - 0 38|c5c4 d7e8
01hHF|final-menores|1572|8/3bkpp1/7p/2PB4/1K6/p5P1/5PP1/8 b - - 6 44|d7e6 d5e6 e7e6 b4a3
036i1|final-menores|1634|4B3/8/1p5p/2pk1bp1/PP1p1p2/2P2P1P/3K2P1/8 b - - 0 40|d5c4 e8f7 f5e6 f7e6
03O0Q|final-menores|1638|8/8/P4k2/2b3p1/4p1Pp/7P/4pBK1/8 b - - 1 57|e4e3 f2e1 f6e5 g2f3
00ME0|final-menores|1656|8/1p6/p1b5/5k1p/1PB1p2P/P3P1K1/8/8 b - - 2 35|f5e5 c4f7 c6d7 f7h5
0346V|final-menores|1675|8/4kp1p/4p2P/2Pb2P1/3K4/8/8/8 b - - 2 38|f7f5 g5g6 h7g6 h6h7 e7f6 h7h8q
03R5U|final-menores|1722|8/8/8/6p1/2pBp1k1/1p6/1P2K3/8 b - - 2 61|g4g3 e2e3 g3h3 e3e4 c4c3 d4c3
02ICM|final-menores|1776|4k3/8/8/4N3/1pPP4/pK5P/3n2P1/8 w - - 2 51|b3c2 b4b3 c2d2 a3a2 d2c3 a2a1q
041Zm|final-menores|1816|3Bk1K1/4P3/8/8/ppp3P1/P7/1P6/8 w - - 0 56|d8a5 c4c3 b2c3 b4b3 a5b4 b3b2
02Bzk|final-menores|1821|8/8/8/8/2n4P/2K3P1/p1N5/1k6 w - - 1 63|h4h5 c4e3 c2e3 a2a1q
07qqp|final-menores|1823|8/4k3/p7/2KP3p/1P3n1P/8/5p2/5N2 w - - 0 44|f1e3 f4g2 e3f1 g2h4
00g9R|final-menores|1828|8/p4k2/2p3PP/2P2K2/8/2b5/P7/8 b - - 0 42|f7g8 f5e6 c3d2 h6h7
08Nle|final-menores|1828|2b2k2/8/p3p1p1/1p1p1pPp/3P1P1P/1P1BP3/P2K4/8 b - - 1 34|f8e7 d2c3 e7d6 c3b4 d6c6 b4a5
0692H|final-menores|1874|8/8/3p1p2/p2P1kp1/P4P2/2N2K2/1p6/8 w - - 0 50|f4g5 f6g5 c3b1 f5e5
06TSi|final-menores|1898|8/6pp/3b1p2/B7/1pP2P2/3K2P1/k6P/8 w - - 0 35|d3d4 b4b3 a5c3 d6b4 c3b4 b3b2
04gZJ|final-menores|1991|8/8/1n6/4P3/pNk3K1/6P1/1P6/8 w - - 3 66|e5e6 c4b4 e6e7 b6d5
00ziz|final-menores|2001|8/p1p2k1p/Pp5P/1PPP1K2/3P4/8/8/2b5 b - - 0 45|c1h6 d5d6 c7d6 c5b6
07AKC|final-menores|2018|8/8/8/8/p2B4/2Pk4/5K2/8 w - - 0 66|f2e1 a4a3 d4e5 d3c4 e5f6 a3a2 e1e2 a2a1q
06TyG|final-menores|2101|8/8/6p1/2B2p1p/1P1p1P1P/1kb3P1/4K3/8 w - - 1 50|b4b5 b3c2 b5b6 d4d3
01oWi|final-menores|2140|8/p7/8/1PP1p3/4K1k1/2b3P1/8/8 b - - 0 48|g4g3 b5b6 a7b6 c5c6
0Iz84|final-menores|2200|8/6pp/8/4bkp1/2p5/2P1BP1P/3K2P1/8 w - - 1 46|e3d4 e5d4 c3d4 f5e6 d2e3 e6d5
0FwhQ|final-menores|2275|8/8/8/4k1pp/pP2B3/1b3K1P/1P6/8 w - - 0 44|b4b5 b3d5 e4d5 e5d5 b5b6 d5c6 b6b7 c6b7
0AbZT|final-menores|2291|5k2/8/4K3/p3PPp1/P7/2b4P/8/8 b - - 0 55|f8e8 f5f6 c3b4 e6f5 e8d7 e5e6
02hgA|final-menores|2303|8/p1k1bp2/1p2p1pp/4PP2/2p1K1P1/P1P1B3/1P4P1/8 b - - 0 30|e6f5 g4f5 g6f5 e4f5 h6h5 e5e6 f7e6 f5e6
00sQw|final-menores|2306|8/8/2bk4/p3pB2/5P1p/P2KP3/8/8 w - - 1 40|d3c4 e5f4 e3f4 c6d7 f5d7 d6d7
0D5Ot|final-menores|2345|4b3/4P3/p7/8/1K6/1P1k4/P7/8 b - - 0 54|d3c2 b4a5 c2c3 a5a6
0M3v7|final-menores|2371|8/8/k7/P7/K1np1P2/8/4p3/4N3 w - - 4 59|f4f5 d4d3 e1d3 c4b2 d3b2 e2e1q
00DZe|final-menores|2378|8/5k2/7p/p1P1bPpP/Pp2P3/1P1pBK2/8/8 w - - 1 47|e3f2 g5g4 f3e3 e5d4 e3d3 d4f2
0FMIf|final-menores|2382|8/8/3p2k1/B3b1pp/2P1P3/5K1P/8/8 b - - 2 50|g6h6 a5c7 e5f4 h3h4
05MpP|final-menores|2468|8/1p2b3/p1p1p1k1/P3P3/2K2BP1/2P5/8/8 b - - 0 34|e7g5 f4g5 g6g5 c4c5 g5g4 c5b6 g4f4 b6b7 f4e5 b7a6
0843V|final-menores|2480|4kb2/8/5P2/P3K2p/7P/1p6/b7/2B5 b - - 1 50|f8h6 a5a6 e8f7 a6a7 h6c1 a7a8q
0EytC|final-menores|2707|8/6p1/n3pp1p/1pk5/4P3/1P1K3P/2N2PP1/8 w - - 6 39|f2f4 a6b4 c2b4 c5b4 d3c2 b4a3 c2c3 e6e5
00ghH|mate|708|5r1k/6p1/1Q2pq1p/P4r2/3P4/2P1R3/6PP/4R1K1 w - - 1 39|d4d5 f5f1 e1f1 f6f1
00sMF|mate|876|r1bqr1k1/p4pPp/2p1p3/2bpn2Q/8/2NB4/PPP3PP/R1B2R1K b - - 2 15|e5d3 h5f7
00ZN7|mate|884|3q2k1/8/Q2p2p1/3P1p1p/1p2P1nP/1Pp5/2P3P1/5R1K w - - 0 36|e4f5 d8h4 h1g1 h4h2
00pmn|mate|904|8/P6p/6p1/1k6/3pq3/1PP5/6PP/3Q2K1 w - - 0 35|d1d4 e4e1
00pHb|mate|934|r5rk/4qp1p/p4N1Q/1p2p3/3pP3/1P1P3P/1PP3P1/5RK1 b - - 2 23|g8g6 h6h7
00fDM|mate|979|3rrbk1/2p3R1/1p2q2Q/3p4/1P6/2B4P/6P1/3R2K1 b - - 0 33|f8g7 h6g7
00fZM|mate|984|5rk1/1q3r1p/3p2RQ/3p4/3B4/2P2P2/P5PP/6K1 b - - 0 30|h7g6 h6h8
00ems|mate|985|2r1r1k1/1bpn1ppp/p4n2/1p6/1P4q1/P3PN2/1BB1QPPP/3R1RK1 w - - 6 18|f3d4 g4g2
00CtS|mate|993|Q5k1/5q2/p2p4/b1p1pr2/P7/6P1/4KP1R/8 b - - 3 38|g8g7 a8h8 g7g6 h8h6
0104L|mate|996|6k1/pQ3pp1/7p/8/3P4/6Pb/PPr2r1P/2R3K1 w - - 0 25|c1c2 f2f1
00Pw1|mate|998|5r1k/2p3Rp/3p4/p2Pn3/1p2B3/1P6/PKP2r1P/6R1 b - - 1 28|f2e2 g7h7
01IFr|mate|999|6Rk/pp6/1bpN3p/4P1p1/7q/3Q3P/PP4P1/7K b - - 0 28|h8g8 d3g6 g8h8 d6f7
00FH6|mate|1014|r6r/1q2bpk1/7p/p1p1pPpn/Pp2P1nP/1P1B1N2/2P3P1/2BRR1QK w - - 7 30|c1b2 h5g3
005nD|mate|1089|3rk2r/2qn1pp1/p1Q1R3/3n3p/8/8/PP4PP/5R1K b k - 0 23|f7e6 c6e6 d5e7 e6f7
00J1Y|mate|1093|1q3r2/p5k1/1p2pbpp/2p2p2/2P1N3/2P2PQP/PP3P2/6RK b - - 2 29|f5e4 g3g6 g7h8 g6h6
006HV|mate|1132|1r6/5k2/2p1pNp1/p5Pp/1pQ1P2P/2P4R/KP3P2/3q4 w - - 4 31|c4c6 b4b3 a2a3 d1a1
00GY4|mate|1156|3k2r1/pR5R/3r4/4p1q1/7Q/3Pn1PP/PP5K/8 b - - 0 27|g5h4 b7b8
001wR|mate|1163|6nr/pp3p1p/k1p5/8/1QN5/2P1P3/4KPqP/8 b - - 5 26|b7b5 b4a5 a6b7 c4d6 b7b8 a5d8
00Hut|mate|1179|r4rk1/4p1bp/3p2p1/q1pP1P2/4QP2/4B3/1p5P/1BKR3R w - - 0 22|c1c2 a5c3
009J1|mate|1216|rn2k2r/pp2bp1p/2p1pNp1/6B1/5P2/7P/PPP4P/2K1RR2 b - - 3 17|e8f8 g5h6
00H1C|mate|1258|r3r3/1kpRnqpp/p4p2/Qp2P2P/1N6/4Pb2/PPP3P1/2K2R2 b - - 0 22|e7c6 a5c7
005Bm|mate|1284|4rk2/p1q5/1p3Q1b/8/1p5N/2P1p3/P3P3/2K5 b - - 0 43|c7f7 h4g6 f8g8 f6h8
004JD|mate|1306|3r4/R7/2p5/p1P2p2/1p4k1/nP6/P2KNP2/8 w - - 3 41|d2e3 a3c2
000hf|mate|1386|r1bqk2r/pp1nbNp1/2p1p2p/8/2BP4/1PN3P1/P3QP1P/3R1RK1 b kq - 0 19|e8f7 e2e6 f7f8 e6f7
009BH|mate|1400|3r2k1/6p1/4Q3/4B3/1p3P2/4PKP1/3q4/8 b - - 17 51|g8h8 e6h6 h8g8 h6g7
00KHR|mate|1447|8/6pk/1Q1p2n1/4p3/2P3P1/P2PP2P/1B4K1/4q3 w - - 1 35|g2f3 g6h4 f3e4 e1h1
00JR7|mate|1452|r4rk1/pp2q1p1/2p1p2p/3nP1pP/3P2P1/2PQ1R2/PPB5/R5K1 b - - 1 23|f8f3 d3h7 g8f7 c2g6 f7f8 h7h8
00Mbv|mate|1463|2k2b1r/pp3ppp/1n6/BN2p1P1/2Q1Nn1P/8/PP3P2/2KR4 b - - 0 24|b6c4 d1d8
00HXr|mate|1465|2k4r/Q1p2pp1/5n2/3rNq2/4p2p/6Pb/PPP1BP1P/R3R1K1 b - - 1 22|h4g3 a7a8
00IPp|mate|1480|4Q3/6pk/p3p2p/5p2/1p1P2P1/4q2P/2B1n2B/7K w - - 0 35|g4f5 e3f3
00CWE|mate|1496|3r4/1p4p1/2pBkbBp/p1P5/3rp3/P7/1PK2P2/4R3 b - - 1 31|e6d5 g6f7
006pe|mate|1612|r4r2/2q1NN2/4bQpk/2n4p/pp5P/8/1PP2PP1/2KR3R b - - 0 28|e6f7 e7f5 h6h7 f6g7
00NHK|mate|1675|r1b2rk1/1p2b1p1/pqn1p1P1/3pP3/1P1P4/P1N1P3/6P1/R2QK2R b KQ - 0 17|c6e5 h1h8 g8h8 d1h5 h8g8 h5h7
00J1t|mate|1692|r1qr3k/pp3pB1/1np1pb2/8/3P3P/2N2PR1/PP1Q2P1/2KR4 b - - 0 22|f6g7 d2g5 d8g8 g5h5 g7h6 h5h6
00IUW|mate|1708|8/Q1p1r1kp/5pp1/3P3r/4P3/2N2bPq/PPP2R1P/5RK1 w - - 3 23|a7e3 h3g3 h2g3 h5h1
00TRo|mate|1724|5q1k/2r3p1/1p2p2b/3p2NQ/3P4/1p6/5R2/6K1 b - - 1 38|f8b4 h5e8 b4f8 f2f8
016rF|mate|1803|r4qk1/pppb2p1/1bnp1R2/6N1/8/2NQ2B1/PP4PP/7K b - - 0 19|f8f6 d3h7 g8f8 h7h8 f8e7 c3d5
00yzf|mate|1832|3rk3/3N2R1/4P1pr/3pP3/2p5/6p1/PP6/2K5 b - - 3 29|g3g2 d7f6 e8f8 g7f7
00Se9|mate|1838|5rk1/pp1n2r1/3p2N1/2pQ4/2P5/4P1P1/qP2KPP1/7R b - - 1 24|g7f7 g6e7 g8g7 d5g5
00TJN|mate|1850|r3r1k1/pp3pB1/2q3pp/3R1b2/8/P4Q2/BP3PPP/1R4K1 b - - 0 23|f5b1 f3f7 g8f7 d5d7
00rqm|mate|1850|2r2r1k/3b3n/p6q/1p1nN3/7P/3P2Q1/PPP2P2/1K4RR b - - 0 30|d7f5 g3g8 f8g8 e5f7
007en|mate|1862|rn3rk1/4pp1p/3p2pB/2q4P/3bP1b1/Pp2Q3/1P2B3/1K1R2NR w - - 0 20|e3d4 c5c2 b1a1 a8a3 b2a3 c2a2
005wy|mate|1983|1r6/pp2kpp1/2n1p1n1/3p2PQ/5P2/2PqP3/PP1N4/2KR3R w - - 3 27|h5h7 c6b4 c3b4 b8c8 d2c4 c8c4
00NEO|mate|2029|4qr2/pR1b2pk/5p1p/4pPP1/3bB3/3P3Q/P1r4P/4BR1K b - - 0 24|d7c6 h3h6 h7g8 h6g7
010WS|mate|2038|6k1/p2Q4/3p2p1/8/3qPn2/5P2/PPR3PP/6K1 w - - 2 37|c2f2 f4e2 g1h1 d4d1 f2f1 d1f1
00vuv|mate|2058|r3r3/2q1b1pk/p3P1Np/5Qp1/8/3p4/PPp2P2/2R1R1K1 b - - 1 30|d3d2 g6f8 h7g8 f5h7 g8f8 h7h8
00dt1|mate|2143|Q7/8/3B4/2p5/Krkn4/8/8/8 w - - 1 54|a4a3 d4b5 a3a2 b5c3 a2a1 b4b1
01B5q|mate|2171|r4rk1/1pp1np1p/p4Qp1/3P3P/P2Nq3/8/1B4R1/5B1K b - - 0 36|e7d5 f6g7 g8g7 d4f5 g7g8 f5h6
03wQ4|mate|2217|2k1r3/7p/1p6/6Q1/4q2P/3pB3/PPr2P2/3RKR2 w - - 3 31|d1d2 c2c1 d2d1 e4b4
063qZ|mate|2219|r3k2r/pp1n3p/2p1B1p1/4q1B1/3bN3/7P/P1P3P1/4RR1K b kq - 0 23|h8f8 e4d6 e5d6 e6f7
00fxc|mate|2225|4r2k/1pQ2p2/p4N1p/5P2/1P6/P1Pn1K2/4r3/6R1 w - - 1 36|c7f7 e8e3 f3g4 d3e5 g4h5 e2h2
012LI|mate|2232|6k1/p4p1p/4bp2/1p2p3/3r4/KP1nQPN1/P5B1/8 w - - 0 33|g2f1 d4a4 b3a4 b5b4
00nsa|mate|2249|6k1/1p1R3p/pB4p1/P3bpK1/4r2P/6P1/2P2P2/8 w - - 3 34|b6c5 e4g4 g5h6 g4h4 g3h4 e5f4
00LRq|mate|2259|1k6/1p1q4/P2p3p/1NpPpn1Q/5b2/2P3r1/1P2B1P1/R6K b - - 3 28|g3g7 a6a7 b8a8 b5c7 d7c7 h5e8 c7b8 a7b8q
02ouU|mate|2263|2kr2nr/1pp1q2p/p2b2p1/1N1P1b2/2BPp3/Q7/PB3PPP/4R1K1 b - - 1 17|a6b5 a3a8 c8d7 c4b5 c7c6 b5c6 b7c6 a8c6
024nn|mate|2372|2k5/1bp3pp/1p2p3/2n1b3/2P5/Q4rqP/PP1rB1P1/4RRBK w - - 0 25|e2f3 g3g2 f3g2 b7g2
04LMD|mate|2373|4RN2/2R3k1/1r4pp/2p3q1/2P5/2r3PP/7K/8 b - - 0 39|g7f6 f8h7 f6f5 c7c5
02YEp|mate|2459|r1b5/7p/pp4pk/2qpQn1r/8/PBN2P1P/1PP3P1/3RR2K w - - 3 24|e5d5 f5g3 h1h2 h5h3 g2h3 c5f2
03DIX|mate|2489|4rrk1/5pp1/3p3p/p1p5/2q1P3/4Q3/PP3P2/1K2R1R1 b - - 1 23|g7g5 e3g5 h6g5 g1g5 g8h8 e1h1
03BKg|mate|2548|1rbq1k1r/p1p3pp/2nbPpn1/3N4/3P4/2P2Q2/PP3PPP/R1B1R1K1 b - - 2 18|c6e7 f3f6 g7f6 c1h6 f8g8 d5f6
09qMn|descoberto|756|r4rk1/p2b1p2/1qp2n1p/3p2p1/3N4/3B2PP/PPP3P1/R2Q1R1K b - - 2 17|b6d4 d3h7 g8h7 d1d4
00R2A|descoberto|788|2kr1b1R/p5p1/8/3P1p2/8/4B3/PPPK1P2/8 w - - 1 25|c2c4 f8b4 d2d3 d8h8
00GBX|descoberto|862|r6k/pp2n1pp/2nN4/4p1Br/1PB5/2P4b/P3Nb1P/R2R3K b - - 1 22|h5g5 d6f7 h8g8 f7g5
02z11|descoberto|862|r1b1k2r/ppp1qppp/3p1n2/4n3/2Bb4/5N2/PP3PPP/RNBQR1K1 w kq - 0 10|d1d4 e5f3 g2f3 e7e1
00mvr|descoberto|871|7r/ppp1Nk1p/2n5/8/8/2P2pP1/P6P/R1Br1BK1 b - - 0 20|f7e7 c1g5 e7e6 a1d1
086ae|descoberto|912|r2q3r/p3kppp/3bb3/1B6/8/4N3/PP1Q1PPP/R4RK1 w - - 2 19|f1e1 d6h2 g1h2 d8d2
0A2V0|descoberto|916|6k1/5ppp/r4n2/2b5/5P2/2P1p1P1/PP2Q2P/6K1 w - - 0 33|e2a6 e3e2 g1g2 e2e1q
0A5bd|descoberto|948|r3q1k1/1bpn2p1/pp1p3p/3P4/4N1Q1/P7/BbP2PPP/4R1K1 b - - 1 27|b2f6 e4f6 d7f6 e1e8
01vlR|descoberto|964|1r2k1nr/N3pp1p/6p1/8/8/8/PbP2PPP/R1B1K2R w KQk - 0 14|a1b1 b2c3 e1e2 b8b1
05QQ0|descoberto|977|r4q1k/p1p1Nppp/bp1p1n1n/3P4/2P4Q/8/P3RPPP/4R1K1 b - - 11 22|a8e8 e7g6 h7g6 e2e8 f8e8 e1e8
02KdL|descoberto|981|r5k1/p1p1rp1p/1p3np1/8/1QBq4/P1N3PP/1P3P2/5K1R b - - 2 23|a8e8 c4f7 e7f7 b4d4
02yoc|descoberto|982|4k3/7R/1pp3r1/8/P3r2p/1B3K2/1PP5/8 b - - 2 50|e4b4 b3f7 e8e7 f7g6
00yIS|descoberto|1050|3r3k/p5p1/5q1p/8/P1b5/4Q1RP/6BK/8 b - - 6 42|d8d3 e3e8 c4g8 g3d3
00Uo9|descoberto|1139|4Q3/5ppk/2p2b1p/1pq1pP2/2r1B3/5P1P/6P1/5R1K b - - 3 33|c5e7 e8e7 f6e7 f5f6 c4e4 f6e7
00f1Y|descoberto|1179|1r6/p2n1pkp/4p1p1/2Np4/1r6/1P1K1P1P/P3R1P1/2R5 b - - 5 36|b8c8 c5e6 f7e6 c1c8
00Bul|descoberto|1191|rnbqk2r/pp3ppp/5n2/3pN3/2B5/2P5/P1PPQPPP/R1B1K2R b KQkq - 1 8|d5c4 e5c6 c8e6 c6d8
013hi|descoberto|1267|2k5/bpp2B2/p1np4/4pR2/PP2P1q1/1NPP2P1/5RK1/8 b - - 6 30|a7f2 f7e6 c8d8 f5f8 d8e7 e6g4
00AdI|descoberto|1289|3r4/4kp1p/1PQ1p1p1/p3b3/1p2P2P/1P6/6PK/8 w - - 1 36|h2h3 d8d3 g2g3 d3g3 h3h2 g3c3
00kZF|descoberto|1325|r3r3/1p1n2pk/2p1pq1p/2P5/1p2R3/P2Q1N1P/5PP1/R5K1 b - - 1 24|f6a1 e4e1 h7h8 e1a1
00jCD|descoberto|1331|r4r1k/ppp1b1pp/3qQn2/6B1/8/2N5/PPP2PPP/R4RK1 w - - 3 14|e6b3 f6g4 g2g3 e7g5
01CKc|descoberto|1351|2rq1rk1/1b3ppp/p2pp3/bp1n4/3PQ1N1/PP1B4/1BP2PPP/R4RK1 b - - 3 17|d8h4 g4f6 d5f6 e4h4
01JzG|descoberto|1352|8/2k5/8/1r2p2R/6p1/3K4/1p4PP/1N6 w - - 0 41|h5g5 e5e4 d3c2 b5g5
011J1|descoberto|1366|4R3/5ppk/7p/2p2q2/1n6/2Br2P1/5P1P/1Q4K1 w - - 0 35|c3b4 d3g3 f2g3 f5b1
00rx9|descoberto|1371|3k2q1/pp3pN1/2b5/2pp2Q1/6n1/3P1N2/PbP2PPP/5K2 b - - 3 26|b2f6 g7e6 d8e7 g5g8
017zX|descoberto|1418|5rqk/1p4p1/B1n3Qp/3p4/8/2P2P2/P6P/6RK b - - 0 29|f8f6 g6f6 g7f6 g1g8 h8g8 a6b7
01dGR|descoberto|1442|6k1/1p3p2/2p1bQP1/p3Pp2/2P5/1P6/3q1PK1/8 b - - 0 53|d2h6 g6f7 e6f7 f6h6
009zS|descoberto|1457|r3r1k1/1p3p1p/p1p3p1/8/6bP/Q3b3/PP2B1P1/R3K2R w KQ - 2 20|g2g3 g4e2 e1e2 e3c5 e2f3 c5a3
00XQ8|descoberto|1526|k4r2/pp6/2p3Q1/3p2P1/4r2P/8/PPP2q2/2KR3R w - - 1 30|h1f1 f2e3 c1b1 f8f1 g6g8 e4e8
00AFG|descoberto|1560|r4rk1/2q2ppp/p3bp2/2P2N1Q/Ppp5/8/1PP2PPP/R2R2K1 b - - 6 21|c7c5 f5h6 g7h6 h5c5
002KJ|descoberto|1575|r3kb1r/ppq2ppp/4pn2/2Ppn3/1P4bP/2P2N2/P3BPP1/RNBQ1RK1 b kq - 2 10|f8e7 f3e5 c7e5 e2g4
019Oa|descoberto|1604|3q4/5kpp/p1p5/1p1n4/2p1Q1P1/P6P/1PPB4/1K6 w - - 0 33|e4h7 d5f6 h7f5 d8d2
00Lt1|descoberto|1688|r4k2/pp3p2/2pNR2p/5Qp1/1P3n2/3P4/P1PK1qPP/8 w - - 6 31|d2c3 f4d5 c3b3 f2f5 d6f5 f7e6
00lIV|descoberto|1712|r2qr1k1/pb2bppp/2p2n2/3pN1B1/2P5/4P3/PPQ2PPP/3RKB1R w K - 3 13|f1e2 e7b4 e1f1 e8e5
00Kia|descoberto|1717|5r1k/4n1pp/1p6/pP5Q/P2pB2K/6P1/2P4P/4q3 b - - 4 37|g7g6 h5e5 h8g8 e4d5 e7d5 e5e1
001XA|descoberto|1774|1qr2rk1/pb2bppp/8/8/2p1N3/P1Bn2P1/2Q2PBP/1R3RK1 b - - 3 23|b8c7 b1b7 c7b7 e4f6 e7f6 g2b7
0191t|descoberto|1792|6k1/1p3r2/p1p1p3/4Pqpp/3P4/1P4QP/P4PP1/4R1K1 w - - 0 33|e1e3 h5h4 g3f3 f5b1 g1h2 f7f3
00GiQ|descoberto|1818|5r2/1p3p1k/6pp/p1qp1P2/7Q/5N2/6PP/5N1K b - - 4 31|b7b5 f3g5 h7g7 f5f6 g7f6 g5e4
006fF|descoberto|1819|r1b4r/pp1k2pp/2nb2q1/1B1p2B1/3p3Q/8/PPP2PPP/3RR1K1 b - - 5 17|h7h6 h4g4 d7c7 g5d8 h8d8 g4g6
02EM7|descoberto|1820|2q5/4Q3/4p1k1/3p2P1/p2Pp3/4P3/5PK1/8 b - - 0 52|a4a3 e7f6 g6h7 g5g6 h7h6 g6g7 h6h7 f6f8
00dqP|descoberto|1839|r1b2rk1/5p1p/p3pP2/1p1p4/5q1n/1P5P/P1P1QPB1/1K1R2R1 b - - 2 21|f4f6 g2d5 h4g6 d5a8
00MQl|descoberto|1843|r1b2k1r/pp3ppp/2p5/2bp4/3N1Pnq/1B2B3/PPP3PP/RN1QR2K w - - 4 15|d4f3 c5e3 f3h4 g4f2 h1g1 f2d1
00zdb|descoberto|1864|2rqr1k1/pb3p2/1p4pp/n2p4/P1pRnN2/2P2N1P/BPQ2PP1/3R2K1 b - - 2 20|c8c5 d4e4 d5e4 d1d8
00IYg|descoberto|1880|r1b2r2/pp2npp1/1qn1p1k1/3pP1N1/3P3P/P7/1P1Q1PP1/RN2K2R b KQ - 0 13|f7f6 h4h5 g6h6 g5e6 h6h7 e6f8
003wQ|descoberto|1895|2r2rk1/6pp/3Q1q2/8/3N1B2/6P1/PP1K3P/R4b2 w - - 0 24|a1f1 f6d6 f4d6 f8f1
025Rn|descoberto|1967|2rr1bk1/R4pp1/4p1bp/3n4/1pq1N3/5QBP/1P3PP1/1B2R1K1 b - - 3 29|c4b5 e4d6 f8d6 b1g6
01n09|descoberto|2140|r3k2r/pB2qppp/2pp4/4n3/1B6/4P1Pb/PPPQ1P1P/R3K2R w KQkq - 0 15|d2d6 e5f3 e1e2 e7b7 e2f3 c6c5
00vUf|descoberto|2182|3R4/p4pkp/2p5/6p1/1P1B4/r3PP2/2r3PP/5K2 b - - 6 31|g7g6 d8d6 f7f6 d6f6 g6g7 f6c6
01tgp|descoberto|2197|6r1/4pk2/p1rp1n2/4pQ2/Np2P3/1P2qRp1/P1P5/1K3R2 b - - 1 33|e3e2 f5h5 g8g6 f3f6 e7f6 h5e2
05fU3|descoberto|2220|2r3k1/4qppp/4p3/2p1Q3/4P3/2R5/rP3PPP/2R3K1 b - - 0 26|a2b2 c3g3 g7g6 e5b2
00oOp|descoberto|2252|5rk1/p3ppbp/bq3np1/3p4/3P4/1BN2Q2/PrPB1PPP/R3K2R w KQ - 4 15|c3d5 f6d5 f3d5 g7d4
01jRL|descoberto|2260|r5k1/4p1b1/p2qN1p1/1p1P3p/1Pp3b1/Q1N3P1/P4rBP/4R2K b - - 3 30|g7e5 c3e4 d6b6 e4f2 b6f2 e1e5 f2d2 a3e3
01A5W|descoberto|2278|4r1k1/pp3p2/3p1Ppq/5P2/4r3/6RP/PP3Q2/6RK b - - 2 39|e4e2 g3g6 f7g6 f6f7 g8f7 f5g6 f7e7 f2e2
00P81|descoberto|2285|6k1/5p2/4p2p/3pPP2/1R5P/7r/2B5/2b2K2 b - - 0 46|h3c3 b4b8 g8h7 f5e6 c3c2 e6e7
02Lda|descoberto|2366|2k1r3/pp3p1p/2p5/q1b1B3/3nP3/2N3QP/PP3PP1/5K1R w - - 4 20|f1g1 e8e5 g3e5 d4f3 g2f3 c5f2 g1f2 a5e5
02u8i|descoberto|2375|5r2/4Qpk1/6p1/qp1p1bNn/3P3P/pPr2P2/P3N3/K2R2R1 b - - 3 27|a5c7 g5e6 f5e6 g1g6 g7h7 g6h6 h7h6 e7g5 h6h7 g5h5
02nDq|descoberto|2392|r3k2r/ppnqn1pp/2pb1p2/3p4/3P4/P2Q1N2/1PPBNPPP/R3R1K1 b kq - 2 13|e7f5 e2g3 f5e7 g3f5 e8g8 f5d6
04IsZ|descoberto|2461|5k2/2rR1pp1/5b1p/1P5P/P1B5/1K2r3/8/3R4 w - - 0 36|b3b4 f6c3 b4b3 c3d4 b3a2 c7d7
037KQ|descoberto|2517|r1r3k1/pR3pp1/4p2p/2p5/4Q3/q2B3P/P1P2PP1/6K1 b - - 2 20|g7g6 e4f4 c8f8 d3g6 f7g6 f4h6 a3c1 h6c1
06vuB|descoberto|2531|r3nrk1/1pqbp1bp/p2p2p1/4n3/4P1P1/1NN1BP2/PPPQB3/R3K2R w KQ - 0 15|e3h6 e5f3 e2f3 g7c3 b2c3 f8f3
01uWs|descoberto|2604|2kr3r/bpp2pp1/2pqbn2/P6p/1p2P3/2PP3P/2N1BPP1/R1BQK2R w KQ - 1 14|c2b4 f6e4 d3e4 d6c5 e1g1 d8d1
0IQWZ|desvio|852|k6r/p2qr2p/1Q2bpp1/3p1p2/N2P3P/8/PPP1R1P1/2K1R3 b - - 0 24|a7b6 a4b6 a8b7 b6d7 e7d7 e2e6
0EYiI|desvio|859|r2n2k1/p3q2p/4bpp1/1p2p3/Q7/PNP1P1BP/5PP1/R5K1 w - - 0 27|a4b4 e7b4 a3b4 e6b3
0WLwO|desvio|886|4r3/p4kbp/5n2/5n2/4P3/2P4p/PP5P/RNB3KR w - - 0 22|e4f5 e8e1 g1f2 e1h1
0XncK|desvio|908|b1rr2k1/p4Rq1/1p4p1/8/3P2p1/P1N5/1P3Q1P/5RK1 b - - 0 30|g7d4 f7f8 d8f8 f2d4
06scF|desvio|910|2r3k1/1p4pp/p3p3/8/3p1nP1/8/PPr4P/1K1RQ3 w - - 0 29|d1d4 c2c1 e1c1 c8c1 b1c1 f4e2 c1d2 e2d4
0SC5Y|desvio|924|4r1k1/3npp1p/3p2p1/qp6/4N3/1P2QPP1/P4P1P/2R3K1 b - - 1 22|a5b6 e4f6 d7f6 e3b6
0BL0C|desvio|952|2r4r/pp3kp1/4p2p/q2pPn2/3N4/2PQ4/PP3P1P/R3K1R1 b Q - 0 20|f5d4 d3g6 f7e7 g6g7 e7d8 g7h8
07xF8|desvio|974|8/7p/1p4p1/p1nkp3/8/P3K2P/2PB2P1/8 b - - 1 44|c5e4 c2c4 d5c4 e3e4
0DgvD|desvio|976|2kr4/pp2bQ2/4p1p1/8/2P2PP1/PB5P/KP6/7q b - - 0 26|c8d7 b3a4 d7c7 f7e7
0MfEk|desvio|977|4rr1k/1p4p1/p6p/3R4/P7/1P3P1P/1q4P1/2RQ3K w - - 2 28|d1c2 e8e1 c1e1 b2c2
0Aox8|desvio|986|4Rbk1/pp1n2pq/2p5/8/2P3Q1/1P6/P4P2/6K1 b - - 0 29|d7f6 g4e6 g8h8 e8f8
04F28|desvio|994|7R/5p2/4b2p/4P3/4K1Pk/7P/7b/8 b - - 6 48|h4h3 h8h6 h3g4 h6h2
01fHH|desvio|1112|r4rk1/pp3ppp/2p2q2/3p4/4n3/1P1BQN2/1K3PPP/3R3R w - - 2 18|b2c2 f6c3 c2b1 c3b3
01do1|desvio|1142|5rk1/n2P3p/1p2p1pQ/pP3p2/q3p1N1/8/5PPP/5RK1 b - - 0 34|f5g4 h6f8 g8f8 d7d8q
00n3G|desvio|1151|1k4r1/7p/1p4r1/pPp1qp2/P1Pp1R2/3Q2NP/2P4K/5R2 w - - 4 32|f1f3 g6g3 f3g3 e5f4
01DJq|desvio|1161|4R3/6p1/5bk1/N6p/8/1P6/6PP/3r1K2 w - - 1 45|e8e1 d1e1 f1e1 f6c3 e1d1 c3a5
01vYl|desvio|1174|r6r/p1p2pk1/1p1qpbB1/8/3P2R1/2P2P2/PPQ2P1P/2KR4 b - - 0 18|f7g6 c2g6 g7f8 g6f6
00d9q|desvio|1180|1r1q1r2/Q2k3p/2pp1npb/2p2P2/8/2N5/PP3PPP/4RRK1 b - - 0 19|d8c7 e1e7 d7e7 a7c7
00SyL|desvio|1182|1rb2rk1/4bppp/p1n1p3/1p1qP3/7N/P5P1/1PQ2PBP/R1B2RK1 b - - 1 15|d5c5 c2c5 e7c5 g2c6
00Bp0|desvio|1230|1r2kr2/pp3p1p/2b1pn2/4N3/2P5/1N1B4/P3KP1P/6R1 b - - 4 21|f6e4 e5c6 b7c6 d3e4
01osm|desvio|1275|7r/pp2Rp2/1n4pk/4Q3/3N2q1/8/PP3PPP/5bK1 w - - 4 29|g1f1 g4d1 e5e1 d1d4 e1e3 d4e3
01o3H|desvio|1331|r4rk1/BRp2pp1/3b3p/8/2P2P2/6P1/P6P/3R2K1 w - - 1 23|c4c5 a8a7 b7a7 d6c5 g1f1 c5a7
00761|desvio|1343|3r2k1/1b3pbR/p2P2P1/3p2N1/2p5/2P2N2/PP6/2K5 b - - 0 28|f7g6 h7g7 g8g7 g5e6 g7g8 e6d8
01XK2|desvio|1391|3r1rk1/pp3pp1/2p2b1p/4p3/4Pnb1/2P2NN1/PP2BPK1/R1B1R3 w - - 2 19|g2h2 f4e2 g3e2 g4f3
00Rmm|desvio|1415|2rr2k1/5ppp/p7/1p1nP3/1B1P1PP1/PK5P/4R3/3R4 w - - 4 30|e2c2 c8c2 b3c2 d5e3 c2d3 e3d1
00g5H|desvio|1429|2r3k1/p4pp1/1p5p/1Q6/8/5P2/qP4PP/3R2K1 b - - 3 30|a2c4 d1d8 c8d8 b5c4 d8d1 g1f2
0068B|desvio|1430|r1q3k1/4bppp/pp2pn2/4B3/8/2N2Q2/PPPR1PPP/6K1 b - - 0 18|f6d7 d2d7 c8d7 f3a8
00PUc|desvio|1460|3r3k/pp4bp/3Bn1p1/7n/8/8/PP3P1K/R4RN1 w - - 1 27|a1d1 d8d6 d1d6 g7e5 h2h1 e5d6
00DkJ|desvio|1480|3r1bnr/2p2ppp/2b5/R1k5/5P2/2N5/4N1PP/1R4K1 b - - 3 21|c5d6 b1d1 d6e7 a5e5 e7f6 d1d8
006E1|desvio|1509|5rk1/R4pp1/1p5p/3Q4/1PPp2q1/3P2P1/5P2/4nK2 w - - 0 34|f1e1 f8e8 e1f1 g4h3 d5g2 e8e1 f1e1 h3g2
004Ud|desvio|1526|r1bqk2r/p3Bppp/3p4/1ppn4/4P3/4Q3/PPP2PPP/2KR1B1R b kq - 0 11|d5e7 f1b5 c8d7 d1d6 d7b5 d6d8
00uKb|desvio|1550|6k1/p4rp1/8/2p1Bq1p/2P1b3/2P3QP/P5P1/4R1K1 w - - 0 30|g1h2 h5h4 g3h4 f5e5
01243|desvio|1556|r7/pp1Qp1B1/8/3kb3/4q3/8/PP3PP1/5K2 b - - 4 34|e5d6 d7b7 d5e6 b7e4
00lvP|desvio|1576|6k1/p4pp1/1p3q1p/2p1R3/2Q5/2P2N1P/P1P2PPK/2r5 w - - 4 24|c4a6 f6f4 g2g3 f4f3 e5e8 g8h7 a6d3 f3d3
00l7Y|desvio|1578|r1b2q2/p3p1bk/2p3p1/3pn2p/8/2NB3P/PPPBQ1P1/5RK1 b - - 1 17|f8d8 e2h5 h7g8 d3g6 e5g6 h5g6
0128O|desvio|1766|r4rk1/1q1p2pp/p1b1p3/2p1Q3/8/1B6/PPP2PPP/3RR1K1 b - - 0 21|c6g2 d1d7 b7d7 b3e6 g8h8 e6d7
00e7H|desvio|1805|8/7p/p1p4k/1p1p4/3Qpq2/2P2NpP/PP4K1/8 w - - 0 44|f3d2 c6c5 d4c5 f4d2
00ldC|desvio|1821|3r1r2/pp3pk1/2p1pRp1/6Qp/2P5/P7/1q4PP/5R1K b - - 1 31|d8d2 f6g6 f7g6 g5e7 g7h6 e7f8 b2g7 f8f4 h6h7 f4d2
017qg|desvio|1835|8/5R1P/3k2p1/4p3/4P1P1/8/p4p1K/r7 w - - 0 46|h7h8q a1h1 h2h1 a2a1q h1g2 a1g1
00bqJ|desvio|1837|r7/1pp4k/p2p3p/3Ppq2/2P2bb1/1N2R3/PP1Q4/1K1N2R1 w - - 8 27|d2c2 f5c2 b1c2 g4d1 g1d1 f4e3
015Vc|desvio|1858|q4r1k/5pbp/2Np1np1/3P2B1/pQb5/5B2/P4PPP/4R1K1 b - - 1 23|c4d5 g5f6 d5c6 f6g7 h8g7 b4c3
00Yuf|desvio|1905|5rk1/n1q2ppp/1p1bpn2/1B1p1b2/NP1P4/P3PN2/3B1PPP/3Q1RK1 w - - 0 19|b5e2 f5c2 d1a1 c2a4
00afi|desvio|1905|3r2k1/1p5p/pbbqpr2/3PR3/P5p1/2B2N1P/1PQ2P1P/3R3K b - - 0 26|f6f3 e5g5 g8f8 c2h7 d6h2 h1h2 f3h3 h7h3
008lc|desvio|1912|7k/pb1qn2n/1p2R2Q/2p2p2/2Pp4/3B4/PP3PrP/4RK2 b - - 1 27|g2g7 h6g7 h8g7 e6e7 d7e7 e1e7
016vg|desvio|1968|4r1k1/2R3p1/p3r2p/1p2p3/1q3P2/1P4P1/P3Q2P/4R1K1 w - - 0 31|f4e5 e6e5 e2e5 e8e5 e1e5 b4d4 g1f1 d4e5
00WTN|desvio|1985|8/7R/B2k4/2pnp3/P7/3KP3/1r6/8 w - - 1 43|a6c4 e5e4 d3e4 d5f6
00LZl|desvio|2185|r2qkb1r/ppp2ppp/2n5/3pPb2/3n1B2/2NB1N2/PP3PPP/R2QK2R b KQkq - 3 9|f8b4 f3d4 c6d4 d1a4 d4c6 d3f5
013U2|desvio|2199|r1b2k2/p2pbP2/1pn3pr/1P5p/2B5/P1B3N1/2P3PP/1K2R3 b - - 0 23|c6d8 e1e7 f8e7 c3b4 d7d6 b4d6
03N7A|desvio|2204|r3q2r/1Q4p1/p2kPp1p/3pb3/6P1/N1p5/PP6/3R1RK1 b - - 1 24|e8c6 d1d5 d6d5 f1d1 e5d4 d1d4 d5d4 b7c6
01JlU|desvio|2245|4r2r/p4pk1/1pp3p1/6q1/2BP2P1/6Q1/PP2N1R1/6K1 w - - 8 35|g3c7 g5e3 g2f2 h8h1 g1h1 e3f2 c7f7 f2f7
004Op|desvio|2251|2kr2r1/1bp4n/1pq1p2p/p1P5/1P3B2/P6P/5RP1/RB2Q1K1 w - - 3 26|e1f1 d8d1 f1d1 g8g2 g1f1 g2g1 f1e2 g1d1
00VlM|desvio|2274|1k6/1p2rp1p/1p4b1/1N1B4/2P2p2/3p3P/P2Rr3/2K2R2 w - - 4 34|f1f4 e2e1 c1b2 e7e2 b2c3 e1c1 c3d4 e2d2
04ACF|desvio|2280|r4rk1/ppbb2pp/2p1p3/2Pp4/3PpR2/2N1P3/PPQ1B1PP/R1B1q1K1 w - - 4 16|f4f1 f8f1 e2f1 a8f8 c2e2 f8f1 e2f1 c7h2 g1h2 e1f1
02prq|desvio|2328|5r2/1bq1k2Q/p3pr2/1p1n1pN1/5Pn1/8/PP4PP/3RRBK1 b - - 2 27|e7d6 e1e6 f6e6 h7c7 d6c7 g5e6 c7d7 e6f8
04Ypw|desvio|2328|r3r1k1/pp3p2/2p1p1p1/2P1P3/4q3/1P2B2Q/P5PK/7R b - - 5 32|g8f8 h3h8 f8e7 h8f6 e7d7 f6f7 e8e7 h1d1
01YvD|desvio|2330|3rr1k1/p4p2/2BBb1p1/4b2p/4P1qP/6P1/P2Q1P2/3R1RK1 w - - 3 23|f2f3 g4g3 d2g2 e5d6 g2g3 d6g3 c6e8 d8e8
01lBC|desvio|2363|r1b1kb1r/pppp1ppp/2n4n/3NP3/8/6B1/PqP1PPPP/R2QKBNR w KQkq - 2 7|d5c7 e8d8 c7d5 f8b4 d5b4 b2c3 d1d2 c3a1
04Wkb|desvio|2478|8/p7/4p3/2N1Pk1p/1P1pnP2/6PK/8/8 w - - 0 44|c5e4 f5e4 h3g2 h5h4 g3h4 e4f4
05SOm|desvio|2592|6rk/3b1prp/p2p1Q2/2pPp3/3qP1P1/5B1P/5PK1/R6R w - - 3 26|f6d6 d7g4 h3g4 g7g4 f3g4 d4e4 g2f1 e4h1 f1e2 h1e4
05oHZ|desvio|2797|3r2k1/2q2p2/4p1p1/4P2p/4Q3/pPP1P3/P1R2PPP/2K5 w - - 3 39|c3c4 c7a5 c1b1 a5e1 c2c1 e1f2
0Ahyx|cravada|778|B7/8/6p1/4bbk1/8/5R1P/4PPK1/8 w - - 3 45|a8e4 f5e4 g2g1 e4f3
0HWsD|cravada|881|8/p3Qpqk/1p4p1/2r5/7P/P7/1PP5/1K3R2 b - - 7 39|c5d5 f1f7 d5d1 b1a2 g7f7 e7f7
0KgEn|cravada|936|r2q1rk1/5p2/bpn3Pp/p2pP3/P2P3b/2PQ4/2B4P/RNB2RK1 w - - 1 21|g6f7 f8f7 d3g6 f7g7
0ABX8|cravada|959|3r2k1/p3bppp/1p1Pp3/1Q6/1P3P2/8/2q3PP/3RR1K1 b - - 0 24|d8d6 b5e8 e7f8 d1d6
0IDcd|cravada|967|4r1k1/ppp2pp1/1r1n2np/8/3N3R/P1PQP3/1B1RKPP1/8 w - - 18 25|h4h1 g6f4 e2e1 f4d3 d2d3 b6b2
0GvVQ|cravada|969|3r2k1/pp2Npp1/3P2np/4p3/1P6/1r4P1/6KP/3RR3 b - - 4 32|g6e7 d6e7 d8e8 d1d8 f7f6 d8e8
0LGTB|cravada|973|r1b3k1/pp3rpp/8/3pn1q1/8/7P/PPB2PP1/RN1Q1RK1 w - - 2 17|d1d5 e5f3 d5f3 f7f3
0KJgY|cravada|978|rn2kb1r/ppp1n2p/5pq1/3p1b2/3P3Q/8/PPP1BPPP/RNB1R1K1 b kq - 2 10|b8c6 e2h5 e8c8 h5g6
0OwmM|cravada|979|r1bqkb1r/1p1n1ppp/p3p3/4N3/3p1P2/2N5/PPP3PP/R1BQ1RK1 w kq - 0 11|d1d4 f8c5 d4c5 d7c5
06Z8B|cravada|980|3r4/1b2kp1p/2q1pp2/1pb5/8/1B3N2/1PP1QPrP/4R1RK w - - 0 20|g1g2 c6f3 e2f3 b7f3
01fG3|cravada|987|1k2Q3/1qp5/1p3p1p/4p3/8/2P1n3/PP1R2rP/7K b - - 3 31|b7c8 d2d8 c8d8 e8d8
08cOZ|cravada|995|4rr2/pp4pk/7p/8/P7/1q1P1NP1/3QP1K1/7R b - - 1 33|b3e6 f3g5 h7h8 g5e6
02T47|cravada|1111|r3k1nr/pp1qppbp/2p3p1/4B3/3P4/2N2Q2/PPP3PP/R3R1K1 b kq - 4 14|g8f6 e5f6 g7f6 f3f6
01yds|cravada|1160|2r3k1/5p2/4b1p1/2Q1P2p/4KP2/6P1/7P/8 w - - 3 65|c5d4 c8c4 d4c4 e6c4
02MwE|cravada|1161|4rnk1/pb2r1pp/1p1q1p2/5P2/2BppN2/7R/PP1Q2PP/4R1K1 b - - 1 24|g8h8 f4g6 f8g6 f5g6
01M89|cravada|1175|8/2p5/1p2B3/p7/5r2/P4pN1/1PP4k/1K4R1 w - - 1 59|g3e2 f3e2 g1e1 f4f1 b1c1 f1e1
00cy1|cravada|1216|2rknb2/3q1pp1/p1pP3r/1pQ1P2p/5P2/1P4P1/PB4K1/3R4 b - - 0 27|h5h4 c5b6 e8c7 d6c7
00ZSd|cravada|1250|2R5/5pk1/pb4p1/1p1q4/3P1P1p/P3r2P/1PQ3P1/3R2K1 w - - 6 45|g1h1 e3h3 h1g1 b6d4 d1d4 d5d4
01eyQ|cravada|1273|r2qk2r/3pppb1/p5pp/1p1n4/3p3B/3P1Q2/PPP2PPP/R3RBK1 b kq - 1 14|d5f6 h4f6 g7f6 f3f6
00tB9|cravada|1277|1k1r3r/1bq1b1p1/p2p4/2nBp1P1/4P3/4BP2/1PPQN3/2KR3R w - - 3 24|d5b7 c5b3 c1b1 b3d2
00ZeT|cravada|1280|1Q1k4/4r3/2q4p/2p1pp1P/2Bb4/1P6/P6K/4R3 b - - 4 43|d8d7 c4b5 c6b5 b8b5
003S3|cravada|1319|r4k1r/pNqnppb1/6pn/2p3Np/7P/2P2Q2/PP3PP1/R1B1K2R b KQ - 2 15|a8b8 g5e6 f8g8 e6c7
01PBg|cravada|1348|5r2/2p2pbk/4p1p1/5n1p/1q3P1P/pP3Q2/P5P1/1BBR3K b - - 1 28|f5h4 f3h5 h7g8 h5h4
02MlO|cravada|1389|r1b5/1pp4p/p2p2pk/3Pr3/1PP5/4q1P1/PQ1N2P1/R4R1K w - - 1 23|d2f3 e5h5 f3h4 e3g3
01aXE|cravada|1405|b4rk1/p4p2/2q4p/2p5/2Pb2p1/PR3PP1/1PQ3KP/2B1R3 w - - 0 31|c2e4 g4f3 b3f3 c6e4 e1e4 a8e4
00yP0|cravada|1472|2r1r1k1/7p/1q2pp1Q/p2p3R/3P4/2P4P/P4PP1/6K1 b - - 0 27|b6c7 h6f6 c7g7 h5g5 g7g5 f6g5
00M1q|cravada|1493|2r3k1/2r1q1p1/p3p1Q1/1p1p4/nP1P4/2P4R/P4PPP/2R3K1 b - - 0 30|e7f6 g6h7 g8f7 h3f3 f6f3 g2f3
01xVK|cravada|1499|2b2rk1/3pbppp/3r4/q7/2p5/6P1/PPQ1PPBP/R1B1K2R w KQ - 2 16|c1d2 d6d2 c2d2 e7b4 d2b4 a5b4
00oXF|cravada|1597|3r1rk1/1p3p1p/p1q1b1p1/4P2P/2p2P2/P5R1/2Q1B1P1/3R2K1 b - - 1 25|e6f5 c2f5 d8d1 e2d1
00eWz|cravada|1613|4r1k1/p5bp/1q4p1/2pPrp2/1pP2N2/6PP/P4QB1/1R3RK1 w - - 2 25|f4e6 e5e6 d5e6 g7d4
01UyQ|cravada|1614|4r3/3NP1kp/2p2Rp1/5p2/8/2rp3P/5PP1/4R1K1 w - - 2 34|f6f8 d3d2 e1d1 c3c1 g1h2 c1d1
00LNH|cravada|1663|1k2r3/pp2r2p/2pqbpp1/3n4/2BP1p2/5N1P/PPQB1PP1/1K1RR3 w - - 2 22|c4b3 e6f5 c2f5 g6f5
00XXM|cravada|1713|3r1br1/Qpqk1p2/p1p1p2p/3nP3/8/2P1NP1N/PP6/1K1R3R b - - 3 25|f8e7 c3c4 b7b6 a7c7 d7c7 c4d5
01vf9|cravada|1714|8/1pp2Rpk/3p3p/1q1Pb3/4P3/3P4/5Q1P/1r3B1K b - - 1 32|e5f6 f2f6 b1f1 f6f1
01H66|cravada|1743|4r3/6K1/8/5RP1/1PpP4/P1P3k1/8/4b3 w - - 5 52|f5e5 e8e5 d4e5 e1c3 g7g6 c3e5 g6f5 c4c3 f5e5 c3c2 g5g6 c2c1q
013zx|cravada|1753|1r1q1rk1/1b2bppp/p7/1p1ppP2/3pP1Q1/P2P2P1/BPP4P/R1B2RK1 b - - 1 16|d5e4 c1h6 e7f6 h6g7 f6g7 f5f6 d8f6 f1f6
00umX|cravada|1800|2k3rr/ppp2p2/3b1p2/2pP1q1p/2P2B2/2N2B1b/PP1Q1PP1/R3R1K1 w - - 4 19|f4d6 f5f3 e1e8 c8d7
01Qia|cravada|1836|1k4rr/pp3p2/b3p1q1/3p4/6R1/Q6P/PPP2PP1/4R1K1 b - - 4 27|g6c2 a3g3 e6e5 g4g8 h8g8 g3g8
00eak|cravada|1935|4r1k1/5pp1/5n1p/P5r1/7q/1QP1p1PP/1P3P2/R3RBK1 w - - 0 27|g1h2 f6g4 h2g2 g4f2
001kG|cravada|1952|rnbq3r/1p2bkpp/p4n2/8/2pNP3/2N5/PPP3PP/R1BQ1RK1 b - - 1 11|e7c5 d1h5 f7g8 h5c5
00p93|cravada|1980|1k1r1b1r/n1p3p1/p5p1/1pn1P3/P2B2Pq/2P2Q1P/1PB1K3/R6R b - - 0 24|c5e6 d4a7 b8a7 a4b5 d8d2 e2d2
00p5I|cravada|1995|2r4r/1b4k1/2q1p1p1/2p5/1p1pR1QP/pP1P1PP1/P1P5/4R1K1 b - - 0 30|h8h6 e4e6 c6f3 e6e7 g7f8 e1f1 f3f1 g1f1 f8e7 g4g5 e7d7 g5h6
01xUb|cravada|2014|r1b1k2r/1p2qpbp/p1n1pnp1/8/Q7/2N2N2/PP1B1PPP/2KR1B1R b kq - 9 14|b7b5 f1b5 e8g8 b5c6
02XE2|cravada|2044|2q3rk/pp2bpp1/n1p4p/5P1Q/1P2NP2/2P5/P6P/6RK b - - 4 27|e7f8 e4g5 c8f5 g5f7 f5f7 h5f7
00dWq|cravada|2061|2r1kb2/5p1p/p3p3/1p2P1Q1/1Pq5/P1p3P1/2P4P/2KR1R2 w - - 0 28|g5f4 f8h6 c1b1 h6f4
00x5X|cravada|2099|7r/Bp1k1ppp/b7/4P3/1b1N4/8/PP3rPP/R2K3R w - - 0 19|d4c2 f2d2 d1c1 h8c8 h1d1 c8c2
01HQ8|cravada|2109|r4rk1/pp2qppp/2pp4/4p1B1/2BnP3/P2P1b2/1PP2P2/R1Q2RK1 b - - 1 15|e7f6 g5f6 d4e2 g1h2 e2c1 f1g1
01BG7|cravada|2189|r4nk1/2q2p1p/6p1/1p4Q1/p1pPp1N1/2P3R1/6PP/6K1 b - - 1 25|a4a3 g4h6 g8g7 h6f5
06tor|cravada|2200|r1b2rk1/ppp3p1/1bp5/4P2p/5p1q/2NP3P/PPP1QPP1/R1B2RK1 w - - 0 15|e5e6 f4f3 e2e4 h4g3 e4f3 f8f3
07USS|cravada|2208|2r1kb1r/pR3pp1/2n1p1p1/1Qpp2B1/4qPP1/7P/P3B3/4KR2 b k - 1 18|h8h3 b7b8 e8d7 b8c8 e4b4 b5b4
080mc|cravada|2227|r1bqkb1r/ppp2N2/2npp2p/8/3P4/4P1n1/PPP1BPPP/RN1QK2R b KQkq - 0 9|d8f6 f2g3 e8f7 h1f1
0220F|cravada|2229|1rb3k1/pp4p1/3Qp2p/1N1pP1q1/3P2n1/P7/1P4PP/R4BK1 w - - 4 25|a1e1 g5h4 h2h3 h4f2 g1h1 f2e1
008LT|cravada|2241|r4rk1/6p1/b3p1nN/p1pp4/1p3P1q/3P1Q1B/PPP2PK1/R6R b - - 0 26|g8h8 h6f7 f8f7 h3e6
066yl|cravada|2252|r7/1p1kn1Q1/p2Np2p/3pP3/3P4/4q3/P5PP/5R1K b - - 1 24|e3d4 d6f5 d4c5 f5e7 c5e7 f1f7
06cPX|cravada|2252|5bk1/4rp1p/p2p1Qp1/1p1P4/8/2P1q3/PP4PP/1B3R1K w - - 8 30|f6d6 e3f2 b1d3 e7e1
05iL1|cravada|2259|2kr4/p1p2pQp/1pP1p3/PP4r1/7q/7P/5PP1/R4RK1 w - - 1 26|g7f7 h4h3 g2g3 g5h5 f7h5 h3h5 a5b6 c7b6
05Pl3|cravada|2338|8/3k1r2/p6P/3p1PQ1/6P1/1r2RK2/6R1/5q2 w - - 5 53|g2f2 f1h3 f3e2 b3e3 g5e3 f7e7
006XF|cravada|2372|r5kr/pp1qb1p1/2p4p/3pPb1Q/3P4/2P1B3/PP4PP/R4RK1 b - - 1 17|f5e4 h5f7 g8h7 f1f6 e7f6 f7d7
02yrs|cravada|2425|2kr1bnr/ppq2ppp/2p1p3/3pP1N1/8/1P1QB3/P1P2PPP/RN2K2R w KQ - 1 11|e3a7 c7e5 d3e3 e5a1 e1g1 a1f6
07qNg|cravada|2715|2r3k1/4Bp2/1R3Pp1/8/1Pr2P1p/P3p3/8/1R4K1 w - - 0 36|b1e1 c4c1 g1f1 c1e1 f1e1 h4h3
0B7rf|espeto|672|2k5/pppn2p1/6n1/8/5p2/3PrPqN/PPP2QBR/R5K1 w - - 0 21|a1e1 e3e1 f2e1 g3e1
078kF|espeto|697|r7/5ppp/8/1pk5/2b5/5P2/P2R2PP/K1R5 w - - 2 32|a1b2 a8a2 b2b1 a2d2
02bmv|espeto|824|r4rk1/pp3pbp/5pp1/7q/1Q1PP1b1/3B1N1P/PP1B1P2/R3K2R w KQ - 0 18|h3g4 h5h1 e1e2 h1a1
0BAk9|espeto|890|2r5/5pk1/4pqp1/p2p3R/3P1PQ1/1PP4R/1r4P1/6K1 b - - 0 33|b2b3 h5h7 g7f8 h7h8 f8e7 h8c8
00KMV|espeto|896|1r3k2/1p1q1p2/p2p1np1/2pP2bp/2P1P1n1/1PQ3P1/P3N1K1/3N1R1R b - - 11 28|f6e4 c3h8 f8e7 h8b8
05adP|espeto|917|3r2k1/5bp1/p4pBp/1p1p3P/8/4R3/PPP3P1/1K6 b - - 0 34|d8e8 e3e8 f7e8 g6e8
0Gzs1|espeto|945|6k1/1R4b1/3B2R1/5p2/p2PpP2/P1KrP3/1P6/5r2 w - - 7 48|c3b4 d3b3 b4a4 b3b7
043BF|espeto|950|k2r4/1p5p/p1n2Q2/8/5B2/6P1/qPP4P/2K1R3 w - - 0 31|c2c3 a2a1 c1c2 a1e1 f6d8 c6d8
04e2n|espeto|952|5k1r/r4pp1/1qRbp3/p7/Q2P1P2/P2B2P1/3B3P/6K1 b - - 0 26|b6b2 c6c8 f8e7 c8h8
0F2mf|espeto|968|6k1/p2nQp1p/1pq3p1/2n5/7P/BP6/P4PK1/R7 w - - 1 25|g2f1 c6h1 f1e2 h1a1
0559u|espeto|975|8/8/3k1p2/2p3b1/4p3/4P1K1/8/4R3 w - - 0 46|g3f2 g5h4 f2f1 h4e1
0CshS|espeto|983|2rr2k1/p4pp1/4pq2/6p1/1P1N2P1/P2Q2P1/5PK1/R6R b - - 0 26|d8d4 d3h7 g8f8 h7h8 f8e7 h8c8
00WZO|espeto|1017|8/1R2B3/5p2/1k2bP1p/p6r/5K2/8/8 b - - 7 45|b5c4 b7b4 c4d5 b4h4
00TiV|espeto|1046|8/1kp5/4n3/3pN3/r2P3R/2K4P/8/8 w - - 5 48|e5f3 a4a3 c3c2 a3f3
048Un|espeto|1123|6k1/6p1/8/Q7/P4PK1/6P1/8/3q4 w - - 5 44|g4f5 d1h5 f5e4 h5a5
007tv|espeto|1128|r3k1nr/1pp2ppp/1pnp2q1/4p1B1/2B1P3/3P1Q1P/PPP2PP1/R4RK1 b kq - 0 11|g6g5 f3f7 e8d8 f7f8 d8d7 f8a8
00AB1|espeto|1129|8/7Q/3p1kp1/1p6/2b5/2P4P/5PPK/4q3 b - - 8 36|e1c3 h7h8 f6e6 h8c3
02Ps5|espeto|1134|2k3r1/p4prp/8/2p5/8/NPPp1P2/PB1P1K1P/4R3 w - - 6 23|a3c4 g7g2 f2e3 g8e8 e3d3 e8e1
03o4R|espeto|1149|8/P2P4/4R3/3r2p1/r2k3p/4pB1P/8/4K3 b - - 2 55|d5d7 e6e4 d4c5 e4a4
001xl|espeto|1163|8/4R1k1/p5pp/3B4/5q2/8/5P1P/6K1 b - - 5 40|g7f6 e7f7 f6e5 f7f4
00ICz|espeto|1181|2k2rr1/1p1q3p/1p2p3/1NbpQ3/P1p2P2/6P1/6KP/R4R2 b - - 0 31|f8f5 b5a7 c8d8 e5b8 d8e7 b8g8
044fo|espeto|1276|8/2k5/2b1P3/8/P1B2r2/1KP5/1P6/3R4 w - - 3 56|c4d5 c6a4 b3a3 a4d1
004mT|espeto|1354|5Q2/8/1b1kp1p1/5p2/3p4/5qPK/7P/8 b - - 1 51|d6c6 f8a8 c6d6 a8f3
01qI9|espeto|1362|1r6/1n4p1/1P1p1kp1/4p3/4P3/3K1P1P/5BP1/2R5 w - - 11 46|d3c4 b8c8 c4b5 c8c1
02CX1|espeto|1452|6k1/p3b1p1/1p6/7R/2P5/KP4B1/P3rPPP/8 w - - 1 29|a3a4 e2a2 a4b5 a2a5 b5c6 a5h5
01q52|espeto|1456|4r3/pp3ppk/7p/1qpQ3b/5B2/8/PPP2PP1/2K1R3 w - - 3 24|e1e8 b5f1 c1d2 f1d1 d2c3 d1d5
00coU|espeto|1459|6k1/R7/5K2/1r6/5r2/p4N2/8/5R2 w - - 3 50|f6e7 f4f7 e7d6 f7a7
03JmU|espeto|1495|r3k1nr/1bq2ppp/p2bp3/1B2R3/5B2/P1N5/1P3PPP/R2Q2K1 b kq - 0 14|a6b5 c3b5 d6e5 b5c7 e5c7 f4c7
01Z1w|espeto|1542|r7/2p2pk1/q4np1/3PQ3/4P3/5PPp/2R2NKP/8 w - - 0 34|g2h3 a6f1 h3h4 a8h8 h4g5 h8h5 g5f4 h5e5
03COV|espeto|1553|r4rk1/p2b1ppp/3bp3/3pq3/2pN4/P1P1B1P1/1P1Q1P1P/R4RK1 b - - 0 20|h7h6 e3f4 e5f6 f4d6
02dUE|espeto|1590|2k1r2r/ppq2p2/2pb4/2p2P1p/4P2P/1PQ1RpP1/P1P2P2/R1B3K1 w - - 0 23|e3f3 d6e5 c3e1 e5a1
03YFB|espeto|1680|1k1r3r/p1p1q3/QPn1p3/4P1pp/3Ppp2/2P5/2PK1PPP/RR6 b - - 0 22|c7b6 b1b6 a7b6 a6a8 b8c7 a1a7 c6a7 a8a7 c7c6 a7e7
03jHI|espeto|1689|6k1/5ppp/1q2p3/2Q1b2b/P3P3/3P4/P1RBP2P/1r2K2R w K - 1 24|e1f2 e5d4 c5d4 b6d4 d2e3 d4f6
03fUR|espeto|1704|2r3k1/p2pqpp1/1p6/2r5/5Q2/P2P3R/1P4PP/5R1K b - - 0 27|c5g5 f4h4 f7f6 h4h8 g8f7 h8c8
03HYt|espeto|1785|3k4/3r4/6R1/4R2p/1p2P2P/pP1bPK2/r4NP1/8 w - - 0 42|e5h5 d3e2 f3g3 e2h5
01hL1|espeto|1795|3qr1k1/1b3pp1/p2p1b2/1p6/1P2PBQ1/P1pP1P2/B5PP/4R1K1 w - - 0 21|g4g3 f6h4 g3g4 h4e1
09OT8|espeto|1841|3r1rk1/ppp2ppp/2q1pn2/5P2/3P4/2PB4/PP2Q1PP/R4RK1 b - - 0 17|f8e8 d3b5 e6f5 e2e8 c6e8 b5e8
088eB|espeto|1850|rn1q3r/1ppb3B/pn2pk1p/8/3PP1Q1/8/PP3PPP/RN2K2R b KQ - 1 15|h8h7 g4h4 f6g6 h4d8
04Kar|espeto|1856|2r3k1/5p1p/1qP1p1p1/3pP3/Pr3P2/R1Q4P/6P1/2R3K1 w - - 3 27|c3c5 c8c6 c5b6 c6c1
03fz5|espeto|1925|8/p1bqr1kp/3N1pp1/2PB4/3Q1P1P/6Pb/P1R4K/8 w - - 0 40|d6e4 e7e4 d4e4 h3f5 e4c4 f5c2 c4c2 d7d5
03zfX|espeto|1950|1rb2rk1/p1q2pnp/2pp1Q2/1p4P1/4P3/1P3NNP/P7/1K1R3R w - - 5 27|d1d6 g7e8 d6c6 c7g3
017u3|espeto|1998|r2qk2r/4bppp/p3bn2/1p2N3/5B2/2N5/PP3PPP/R2QR1K1 b kq - 1 19|e8g8 e5c6 d8e8 c6e7 e8e7 f4d6 e7d8 d6f8
08wTC|espeto|2048|5k2/pR3pp1/3N3p/3n4/8/5P1P/P5PK/4r3 b - - 0 33|e1e2 b7b8 f8e7 b8e8 e7d6 e8e2
0BNWh|espeto|2056|1rb1Q3/pp1p1Npk/4p3/2P2p2/1P6/P6P/4qPPK/8 b - - 3 28|e2f2 e8h8 h7g6 f7e5 g6f6 e5g4 f5g4 h8f8 f6e5 f8f2
062GG|espeto|2080|5rk1/p4rpp/2pp4/3p4/8/1P1R1PqP/P1P2QP1/4R1K1 b - - 10 24|f7f3 f2g3 f3g3 d3g3
000qP|espeto|2087|8/7R/8/5p2/4bk1P/8/2r2K2/6R1 w - - 7 51|f2f1 f4f3 f1e1 c2c1 e1d2 c1g1
00baa|espeto|2097|1r1qr1k1/p1p2ppp/1p1b1n2/8/3Q4/1PN3P1/PBP1PPKP/R3R3 w - - 1 15|c3d5 d6e5 d5f6 d8f6 d4c4 e5b2
09eed|espeto|2124|1rb1k3/4bpp1/p1pp4/q4PP1/8/1PPB4/P2Q4/1NK4R b - - 0 22|c8f5 h1h8 e8d7 h8b8
04T3f|espeto|2280|2Q5/pp6/5K2/1P6/7q/4k3/P7/8 w - - 5 44|f6e5 h4f4 e5d5 f4d4 d5e6 d4g4 e6e7 g4c8
0Zz9N|espeto|2290|r2qk2r/p2nbpp1/2Q1p2p/2p1p3/N1P5/3PB3/PP3PPP/R3K2R w KQkq - 4 14|a4c5 e7c5 e3c5 a8c8 c6a4 c8c5
0Wimc|espeto|2304|1r6/1p1b4/1p2pk2/7p/1P3P1K/P1R4P/6B1/8 w - - 0 39|h4h5 b8h8 h5g4 h8g8 g4h4 g8g2
0MPZb|espeto|2326|1r1r1k2/4Nppp/4pP2/4q3/1n2N1P1/1P2B2P/P1R3Q1/6K1 w - - 5 27|c2c5 d8d1 g1f2 b4d3 f2e2 e5b2 e2d1 b2g2
0bf4V|espeto|2374|5r2/1b2qpk1/1p2pn2/p1br2B1/5Q2/2PB4/PP3PPP/3RR1K1 b - - 4 21|c5d6 g5h6 g7h8 h6f8 d6f4 f8e7
0hRr7|espeto|2395|r3r1k1/1p6/1Pp2p1p/p1Pp4/P2P1B2/5Rnq/2Q4P/6KR w - - 0 34|h2g3 e8e1 g1f2 e1f1 h1f1 h3h2 f2e1 h2c2
0dYSe|espeto|2399|4r3/R3bkq1/2b2p2/1p6/2pP4/2Pr1P1p/PP2Q1P1/4R1K1 b - - 1 34|c6d5 e2e7 e8e7 e1e7 f7g6 e7g7
0X57L|espeto|2422|5r1k/pp5P/6B1/5P2/2QP4/q1P2P2/2K4R/r7 w - - 5 39|d4d5 a3a2 c4a2 a1a2 c2b3 a2h2
09P7R|espeto|2429|3q2k1/b4pp1/p3bn1p/1p2Q3/1P2N3/P5P1/4PPBP/2B3K1 w - - 0 26|e4f6 g7f6 e5a1 d8d1 g2f1 a7d4 c1b2 d1a1 b2a1 d4a1
0NG4f|espeto|2439|r4rk1/1bq2pbp/2n1p3/1BN2p2/3p4/P4N2/4QPPP/2R1R1K1 b - - 2 26|a8c8 c5b7 c7b7 b5a6 b7a8 a6c8
0bDMp|espeto|2471|k7/1pp5/4p3/5p2/2PQ2P1/1P3K2/P3RP1q/6r1 w - - 2 40|e2e6 h2h1 f3e3 g1e1 e3f4 e1e6
0XAOu|espeto|2598|2kr1r2/pppqbpQp/2n1b2B/1B1pP3/8/2P2N2/PPP3PP/R3K2R w KQ - 7 12|e1c1 f8g8 g7h7 g8h8 h7d3 h8h6
01Vbe|garfo|679|2r5/3Qnk1p/8/4B2b/Pp2p3/1P2P3/5PPP/3R2K1 w - - 3 32|d1d6 c8c1 d6d1 c1d1 d7d1 h5d1
02qPC|garfo|802|r7/6kp/pp1bp3/2p2r2/2P1Q3/1P3P2/P3KP2/7R w - - 1 29|e4e6 f5e5 e6e5 d6e5
03Naf|garfo|821|4k3/6R1/p2rp3/4N1p1/1p1Pn1P1/7r/PP6/1K1R4 w - - 0 26|d1f1 e4d2 b1c1 d2f1
02Jv8|garfo|833|1r4k1/p2R2pp/1pN1p3/8/8/8/bP3PPP/6K1 b - - 0 26|b8c8 c6e7 g8f8 e7c8
00Rcs|garfo|869|3k4/ppp2p1r/4p2P/5n2/3Pp1N1/2P2K2/P1P3P1/7R w - - 0 30|f3e4 f5g3 e4f4 g3h1
02Rqq|garfo|914|5rk1/2R5/p2r3p/3p1bp1/3P4/1P3P2/P5PP/4R1K1 b - - 0 25|f8c8 c7c8 f5c8 e1e8 g8g7 e8c8
01lB9|garfo|944|1qkr3r/pp1b2p1/5p2/3Pn2p/2Pp1B2/P2B2P1/1Q3P1P/1R3RK1 w - - 2 21|b2d4 e5f3 g1g2 f3d4 f4b8 c8b8
031PB|garfo|953|3r2bk/R6p/6p1/6b1/P7/7P/5PP1/2R3K1 w - - 1 40|c1c7 d8d1 g1h2 g5f4 g2g3 f4c7
01FCo|garfo|967|1k2r2r/1Pp2pb1/1n1p3p/3Pq1p1/1Q1NP3/2P2P2/P4R1P/R3K3 b Q - 0 22|g7f6 d4c6 b8b7 c6e5
02KZc|garfo|985|r7/5pk1/5q1n/1QPp4/pP1PpNp1/P3P1P1/5KP1/8 b - - 0 35|h6f5 f4h5 g7g6 h5f6
01tZS|garfo|987|r5k1/p4pp1/2pB4/6P1/2p3np/P1N5/BPP5/5K2 w - - 0 26|a2c4 g4e3 f1f2 e3c4
00cud|garfo|989|8/5p2/6p1/1p1N1k2/1PbK4/2P3P1/8/8 b - - 0 48|c4f1 d5e3 f5e6 e3f1
00DPI|garfo|1015|3r2k1/1B3p1p/6p1/3N4/3p2P1/6r1/5KP1/3R4 b - - 5 35|g3g4 d5f6 g8g7 f6g4
001wr|garfo|1033|r4rk1/p3ppbp/Pp1q1np1/3PpbB1/2B5/2N5/1PPQ1PPP/3RR1K1 w - - 4 18|f2f3 d6c5 g1h1 c5c4
00eB8|garfo|1044|4rb2/2p1q2k/p1Pp2p1/1p1Q3p/7P/2P2R2/PP4P1/1K6 b - - 1 34|f8h6 f3f7 h6g7 f7e7
00Evs|garfo|1054|5qk1/pQ3pp1/7p/b2N1b2/P3r3/5K2/7P/R4B2 b - - 1 24|g7g5 d5f6 g8h8 f6e4
003jb|garfo|1067|r3kb1r/p4ppp/b1p1p3/3q4/3Q4/4BN2/PPP2PPP/R3K2R b KQkq - 0 11|c6c5 d4a4 a6b5 a4b5
00bTs|garfo|1103|2r4k/6bP/8/3p4/pp1qn3/3N1Q2/PPP3R1/1K5R w - - 5 35|g2g7 e4d2 b1a1 d2f3
0050w|garfo|1104|5rk1/1p2p1rp/p2p4/2pPb2R/2P1P3/1P1BKP1R/8/8 b - - 4 30|g7g3 h3g3 e5g3 h5g5 g8f7 g5g3
00Aas|garfo|1128|3r1rk1/1p2q1pp/5p2/8/1P1n4/6Q1/PPbB1PPP/R2B1RK1 w - - 9 20|d1c2 d4e2 g1h1 e2g3 f2g3 d8d2
00BJm|garfo|1142|r2q1rk1/1Q2bppp/p1N1p3/1p6/2pP1n2/2P5/PP3PPP/R4RK1 b - - 1 18|d8d5 c6e7 g8h8 e7d5
00Ta0|garfo|1163|4k3/1R6/6p1/4Np1p/7P/2r3PK/5b2/8 w - - 11 47|e5g6 c3g3 h3h2 g3g6
00Ybq|garfo|1238|2rr4/4kp2/p3p2q/1p3nNP/3PQP2/P1N5/1P3K2/6R1 b - - 0 34|d8d4 e4b7 d4d7 b7c8
00dnp|garfo|1347|8/Q7/7r/8/6K1/1r2k1p1/6P1/8 b - - 2 64|e3e2 a7a2 e2e3 a2b3
00Myw|garfo|1405|r1b3r1/2q2p1k/1n2p2n/p2pP1NP/P1pP1QP1/1pP5/1P3PB1/R3R1K1 b - - 4 26|h7h8 f4f6 g8g7 f6h6
00SCA|garfo|1430|8/2Q5/2p2nk1/8/2r2K2/8/8/8 w - - 4 71|f4e5 c4e4 e5d6 f6e8 d6d7 e8c7
00Tll|garfo|1467|5r1k/1pp3p1/7p/pP1N4/P3P3/2PP3P/3BnbPK/R7 w - - 2 27|d5c7 f2g3 h2h1 g3c7
00IUT|garfo|1510|1r2r1k1/ppp1q1pp/4b3/4P3/1Q1p1P2/8/P5PP/R1BR2K1 w - - 6 19|d1d4 c7c5 b4a3 c5d4 a3e7 e8e7
00QnO|garfo|1538|1k1r1r2/pp4p1/6q1/2Qp4/5bP1/2P4p/PPN3NP/R4R1K w - - 0 30|g2f4 g6e4 h1g1 f8f4
00UyQ|garfo|1559|4r1k1/p1p2pp1/1p5p/2Q1P3/5r1q/5R2/P3B1PP/R5K1 w - - 0 22|c5c7 f4f3 g2f3 h4d4 g1g2 d4a1
00Nf5|garfo|1581|r1bq1rk1/pp2bppp/2pp1n2/8/5P2/5N2/PBPPB1PP/RN1Q1RK1 w - - 5 11|b1c3 d8b6 g1h1 b6b2 a1b1 b2a3
00SU7|garfo|1584|2rqr1k1/B2b1ppp/5n2/8/3Q4/3B4/P1P2PPP/R3R1K1 w - - 3 22|d4h4 e8e1 a1e1 d8a5 e1a1 a5a7
00HzX|garfo|1607|4r1k1/5pp1/2R4p/1p6/8/1PP3QP/2q2PP1/6K1 w - - 0 29|c6h6 c2c1 g1h2 c1h6
0017R|garfo|1652|r2qk2r/pp2ppbp/1n1p2p1/3Pn3/2P5/2NBBP1P/PP3P2/R2QK2R b KQkq - 0 12|e5c4 d3c4 b6c4 d1a4 d8d7 a4c4
00Uwn|garfo|1655|3r1rk1/p1p2pbp/1p4p1/7n/4P3/1P2BP1q/P1B3QP/3R1R1K b - - 6 23|h3h4 e3g5 h5g3 g2g3
006om|garfo|1783|1r3k2/5p1p/2p1pp2/P2n4/2r1N3/P4PK1/2R2P1P/2R5 b - - 9 29|c4a4 e4c5 a4a5 c5d7 f8g7 d7b8
00Rue|garfo|1828|r2qkb1r/pp1nppp1/2p2n1p/3p1b2/3P4/BP2PN2/P1P2PPP/RN1QKB1R w KQkq - 2 7|c2c4 f5b1 a1b1 d8a5 b3b4 a5a3
01skO|garfo|1869|r4r1k/pp2q3/4p1Q1/1b1p1p2/3R1R2/2P4P/PP4P1/7K b - - 4 27|f8f7 f4h4 f7h7 h4h7 e7h7 g6f6 h8g8 d4h4 h7h4 f6h4
01UH3|garfo|1908|2r1kb1r/ppq2ppp/2n1p3/3pPn2/N2P4/4BN2/PP2QPPP/2R2RK1 w k - 9 14|c1c2 c6d4 f3d4 f5d4 e3d4 c7c2 e2b5 c2c6
01Vmt|garfo|1931|6k1/3p1p1p/2n1p1p1/3q4/4N3/r3PP2/2Q1K1PP/1R6 b - - 2 22|g8g7 c2b2 c6d4 b2d4 d5d4 e3d4
00UI2|garfo|1948|2r3nr/p5pp/b3kp2/3p4/4p3/BP3P2/P1PN2PP/2KR3R b - - 0 18|f6f5 f3e4 f5e4 d2e4 d5e4 d1d6 e6f7 d6a6
00cxg|garfo|1948|r2qk2r/1p2bpp1/p2pp3/8/4b2P/4B3/PPPQB3/2K3RR b kq - 1 17|g7g6 d2d4 e4h1 d4h8 e8d7 h8d8
00OPc|garfo|2013|1k1rr3/ppp1q3/8/4nQNp/8/2P4P/PP4P1/2K1R2R w - - 0 25|g5f3 e5d3 f5d3 d8d3 e1e7 e8e7
00mF3|garfo|2128|1r6/6k1/b2p1p2/2qP1Pp1/1pP1P1P1/3Q4/3BK3/7R w - - 4 38|d3h3 c5c4 e2f2 c4e2 f2g1 e2d1
01jVT|garfo|2142|r2Q1b1N/6pp/p1kn2q1/2pp4/5B2/2P2bP1/PP1N3P/R2K4 w - - 0 23|d2f3 g6d3 d1e1 d3e4
00sJb|garfo|2170|Q1b2r1k/p2np2p/5bp1/q7/5P2/4B3/PPP3PP/2KR1B1R w - - 1 17|d1d7 a5e1 d7d1 e1e3 c1b1 e3b6
01kad|garfo|2172|1r5k/p4q1p/2Q2p2/4pN2/Pr2P3/1P1n3P/K1P2P2/4R2R w - - 5 27|e1b1 b4b3 b1b3 d3b4 a2b1 b4c6 b3b8 c6b8
01DwE|garfo|2174|6k1/5pb1/p1p1p1pp/P1Bq4/2bP1Q2/1rP1RN1P/5PP1/6K1 b - - 0 23|d5f5 f4f5 g6f5 f3d2 f5f4 e3f3
06Vhm|garfo|2205|6k1/2p1n2p/1bn3p1/3p2Pb/2p1p2q/2Q1P3/1B3PBN/5NK1 b - - 1 25|e7f5 c3h8 g8f7 h8f6 f7e8 f6c6
06ZhZ|garfo|2229|r1bqk2r/pp1p3p/3Pp1pb/2P1P3/1P1p4/P2BnN2/4Q1PP/R1B1K2R w KQkq - 3 19|f3d4 d8h4 e2f2 h4d4 f2f6 e3g2 e1e2 d4g4
09EGC|garfo|2267|5k2/5pp1/1p2p2p/p2qP3/1r3B2/Q7/5PPP/4R1K1 w - - 0 32|e1b1 d5e4 b1c1 e4f4
042sX|garfo|2299|2rr1k2/6pp/1p2Qn2/p1b2Rq1/P7/2P3B1/1P3PPP/4R1K1 b - - 2 27|g5g6 f5c5 b6c5 g3d6 d8d6 e6d6 f8g8 d6e6 g6f7 e6c8
07sa7|garfo|2311|Q7/5R2/2krp3/6P1/2p4p/7P/6K1/3q4 b - - 0 46|c6c5 a8a5 c5d4 f7f4 d4d3 a5a3 c4c3 a3d6
05YyB|garfo|2333|6k1/pp2rpp1/2p4p/6qb/P2PRn2/1QP4P/1PB2PP1/5R1K w - - 1 27|f1g1 f4h3 g2h3 h5f3 h1h2 g5d2 h2g3 f3e4
05EbJ|garfo|2338|3r2k1/3B1pp1/p7/Pp3Q1p/5n2/q6P/8/2KRR3 w - - 4 38|c1d2 a3b2 d2e3 f4g2 e3f3 g2h4
09J4E|garfo|2402|5rk1/6pp/1p3p2/pP2q3/4n3/6P1/4RQ1P/3R3K w - - 0 34|f2e3 e4c3 d1e1 c3e2 e3e5 f6e5
09psW|garfo|2437|1k1r4/pp3pp1/1b6/5Q2/3P1P2/1PB1r1q1/PKR5/7R w - - 1 34|f5f7 e3c3 c2c3 g3g2 b2a3 g2h1
084su|garfo|2474|4r3/4Ppk1/2r1p1p1/p1np2Pp/P6P/4N3/5PK1/2RR4 w - - 3 40|e3d5 e6d5 d1d5 c5e6 c1c6 e6f4 g2f3 f4d5
05gRn|garfo|2477|8/p1p1Q1pk/K7/3r4/1p6/P3R1P1/1q6/8 b - - 1 41|b4a3 e7h4 h7g8 e3e8 g8f7 h4e7 f7g6 e7e4 d5f5 e8e6
02eak|garfo|2507|3Q4/1N4pk/p2P3p/1b3p2/3q4/P6P/2P2KP1/4R3 w - - 0 37|e1e3 d4d2 f2f3 b5c6 f3f4 d2d4
0dtiN|promocao|688|5rk1/5p1p/P1p1R1p1/3p4/3P1R2/q1P2Q1P/P5P1/2r2BK1 b - - 0 24|f7e6 f4f8 a3f8 f3f8 g8f8 a6a7
03CME|promocao|714|8/2q5/k7/1p3KP1/8/1Q6/8/8 b - - 2 73|c7d7 b3e6 d7e6 f5e6 b5b4 g5g6 b4b3 g6g7 b3b2 g7g8q
0bOYd|promocao|718|1k1q4/ppp5/4b2P/4p3/4P3/7P/6B1/5R1K b - - 0 37|d8d7 f1f8 d7c8 f8c8 b8c8 h6h7
0Ec3E|promocao|839|8/8/6pk/PQ4qp/2KP4/8/8/8 b - - 8 59|g5b5 c4b5 h5h4 a5a6 h4h3 a6a7
02wKw|promocao|889|6R1/ppp3P1/3k4/2qp4/8/1P6/PK6/8 b - - 0 44|d6e6 g8e8 e6d7 g7g8q
0EjlR|promocao|944|2N2k2/p5p1/2p1PP1p/4K3/7P/rp6/8/8 b - - 0 39|g7f6 e5f6 a3a4 e6e7 f8e8 c8d6 e8d7 e7e8q
0Uyqy|promocao|946|8/8/5p1P/6p1/2pk1p2/1p6/2KN4/8 w - - 0 43|d2b3 c4b3 c2b3 f4f3 h6h7 f3f2 h7h8q f2f1q
0ITmf|promocao|957|6R1/8/8/8/R6p/P1P3pk/7n/7K w - - 0 47|g8h8 g3g2 h1g1 h2f3 g1f2 g2g1q
0fnbn|promocao|958|r1b4r/3pkppp/2n1pn2/2N5/4P3/p1N2P2/1PPR2PP/2K2B1R w - - 0 19|b2b3 a3a2 c3a2 a8a2
0C6mT|promocao|959|8/5pk1/6r1/1P4Q1/P7/8/7p/1K6 w - - 12 59|g5h5 g6g1 b1c2 h2h1q h5h1 g1h1
0kmoX|promocao|984|7r/pb6/1p1PkpPP/1K6/5B2/8/8/8 b - - 0 38|e6f5 g6g7 h8g8 h6h7 g8g7 h7h8q
0C0hL|promocao|990|8/8/5Pkp/p7/6PK/1pB5/r1p4P/2R5 w - - 3 39|h2h3 b3b2 c3b2 a2b2
01oGn|promocao|1051|N1b4r/pp2kppp/4p3/8/3P4/2q1P3/2pN1PPP/R1Q1KB1R w KQ - 6 19|c1a3 c3a3 a1a3 c2c1q
004Lu|promocao|1100|8/p1p4p/4Pk2/2PP1p1P/1r3r2/5B2/P3RK2/8 b - - 3 38|f6e7 d5d6 c7d6 c5d6 e7d6 e6e7
02WQZ|promocao|1154|5rk1/3P1pbp/q3p1p1/r2p4/1Q3P2/N1P1B3/PP4PP/R5K1 b - - 2 23|a5a4 b4f8 g7f8 d7d8q
02VAg|promocao|1190|r3r1k1/1bqp1pbp/p1n3p1/1pNpP3/3p1B2/P4N2/1PP1QPPP/4RRK1 b - - 5 16|d7d6 e5d6 e8e2 d6c7
00L4x|promocao|1206|1r4k1/4Ppbp/p5p1/2q5/p2n4/P2Q2B1/r2N1PPP/3KR2R b - - 0 27|g7h6 e7e8q b8e8 e1e8
023GF|promocao|1265|5k2/R5pp/4pp2/8/2p5/1p2N1P1/1P3PKP/2r5 w - - 0 31|a7d7 c4c3 b2c3 b3b2
00uDH|promocao|1302|2r5/3k1p2/5Pp1/PP1pP1P1/1K1B3P/5p2/8/8 w - - 1 45|d4c5 c8c5 b4c5 f3f2
0040n|promocao|1331|r7/p2k1pp1/p1p1pn2/3p4/3P4/P3PQp1/1PP2P1q/2K4R w - - 0 20|h1h2 g3h2 f3h3 f6g4
01OfD|promocao|1339|8/1p6/k1q5/7P/p7/6P1/4Q2K/8 b - - 5 77|c6b5 e2b5 a6b5 h5h6 a4a3 h6h7
00PHg|promocao|1354|R7/P4p2/5k1p/q5n1/5R2/7P/5PK1/8 b - - 2 46|f6e5 a8e8 e5f4 a7a8q a5a8 e8a8
00BCa|promocao|1372|1r6/p2kp1P1/3p4/2pP4/2P2B2/pN6/5PK1/8 b - - 1 41|a3a2 b3c5 d6c5 f4b8 a2a1q g7g8q
02JVU|promocao|1389|3k4/R7/8/1P2K1p1/1r2B3/2p3PP/8/8 w - - 2 45|a7b7 b4e4 e5e4 c3c2
01jE5|promocao|1521|8/7p/6p1/6Q1/8/2pK1PP1/1r5P/1k6 w - - 10 58|g5c5 c3c2 c5c2 b2c2
02Fwp|promocao|1581|2b5/p4p1k/3q1Pp1/2p5/3p1p1P/1R3P2/PQ4P1/6K1 w - - 0 48|b3b8 d4d3 b8c8 d3d2 b2b3 d2d1q
02wLK|promocao|1595|6k1/ppp2pp1/7p/8/2P3P1/1P2pP1P/PB2Rb1K/4r3 w - - 9 31|e2e1 f2e1 h2g1 e3e2
00yzd|promocao|1637|6k1/8/4p1p1/1P5p/1B2PP2/3pb1KP/2p5/4R3 w - - 2 36|g3f3 d3d2 b4d2 e3d2 b5b6 d2e1
03qSg|promocao|1645|8/R7/pp1nk2P/2p1p3/P7/2P5/4r1P1/6K1 b - - 1 41|a6a5 h6h7 e2e1 g1h2 d6f7 a7f7 e6f7 h7h8q
00rL0|promocao|1647|5q2/3r4/P1k2p1p/1p2pNp1/2b1P1P1/2P2P1P/3r2BK/R5Q1 b - - 4 40|f8c5 g1c5 c6c5 a6a7 d7a7 a1a7 c4f1 f5e3 f1g2 e3g2
01GcH|promocao|1661|8/KP3k2/8/5p2/8/8/1R2p3/2r5 w - - 0 56|b7b8q c1a1 a7b6 e2e1q b8c7 e1e7 c7e7 f7e7
00IHi|promocao|1666|8/4R3/1k6/8/p7/1p1N2P1/5KP1/r7 w - - 0 55|e7e1 a1e1 f2e1 a4a3 e1d2 a3a2 d2c3 a2a1q
040Iy|promocao|1750|8/2q2p1k/4p1pp/1p2P3/4QP2/P6P/6PK/8 w - - 0 32|a3a4 c7c4 e4c4 b5c4 a4a5 c4c3 a5a6 c3c2 a6a7 c2c1q a7a8q c1f4
021wj|promocao|1757|8/1Q2n3/1p2k3/8/P2qp3/5pP1/1r1p1P1P/3R1RK1 w - - 2 45|b7a6 e4e3 a6a8 e3e2
00hSW|promocao|1781|2R5/4b1pk/1r5p/2pPN3/1p2P3/3P4/4K1PP/8 w - - 1 39|e5d7 b4b3 d5d6 e7d6 d7b6 b3b2 b6c4 b2b1q
01kNt|promocao|1796|1rr3k1/5p2/3p2p1/3PP2R/1p6/2p2P2/2Q3PP/6K1 w - - 0 32|h5h4 b4b3 c2c1 b3b2 c1h6 b2b1q g1f2 b8b2 f2g3 b1e1 g3h3 e1h4
04eHX|promocao|1812|r5k1/5pp1/6r1/p1Qp1q2/3P3p/4BP2/PPR2PPP/5R1K w - - 0 21|c2e2 h4h3 c5c2 h3g2
027TT|promocao|1818|4r1k1/bb2rpp1/p2Pq2p/1p6/3P4/1P4P1/P1NQRP1P/4R1K1 b - - 0 24|e6e2 e1e2 e7e2 d6d7 e2d2 d7e8q
02vpt|promocao|1883|r2qk1r1/pbppbp2/1pP1pn2/8/2P5/1P2Pp2/PB2B1PP/RN1Q1RK1 w q - 0 13|c6b7 g8g2 g1h1 f3e2
019uR|promocao|1885|8/4r2k/6p1/8/4qP1p/1P2pR1P/P3Q1PK/8 w - - 0 49|g2g4 e4f3 e2f3 e3e2 f3c3 e2e1q c3e1 e7e1
04Dsf|promocao|1891|1r1k1r2/2p2qp1/1pQp3p/p2P4/4R1BP/8/PPP3p1/2K1R3 w - - 0 32|e4e7 f7e7 e1e7 g2g1q
02MgP|promocao|1989|3r1rk1/p1q3pb/1p1b4/8/3B2PQ/2P2p1P/PP3P2/R3RNK1 w - - 1 28|f1g3 d6g3 h4g3 c7g3 f2g3 d8d4 c3d4 f3f2
016b0|promocao|1994|r5k1/p2Q1pp1/1p2P1rp/2p5/P1Pp4/5q2/1P3P1P/3RRK2 b - - 0 31|g6g2 d7f7 f3f7 e6f7 g8f7 f1g2
04fOd|promocao|2108|4r1k1/ppp2q1p/2n5/2Pb1pp1/Q7/2P1p1P1/PP1NPP1P/4RRK1 w - - 0 20|d2f3 d5f3 e2f3 e3e2 e1e2 e8e2
00XbN|promocao|2117|6k1/R4p1p/6P1/3p4/8/2b5/1r2rBPP/5RK1 b - - 0 26|e2f2 g6f7 g8f8 a7a8
0091A|promocao|2141|1r3rk1/q4ppp/p3Pb2/3nN3/P2P4/7Q/1B4PP/1R3RK1 b - - 0 24|b8b2 e6f7 f8f7 h3c8 f7f8 c8e6
035ti|promocao|2158|3n4/1pk2p2/p7/2p1b3/P1B5/2P2Np1/1P5P/2K5 w - - 0 26|f3e5 g3h2 c4d5 c7d6
04bA8|promocao|2163|8/p5pp/P5p1/8/2pnk3/6P1/5P1P/1R3K2 w - - 2 35|b1b4 c4c3 f1e1 e4d3 b4b8 c3c2
09y2E|promocao|2202|8/p4k2/2bP4/2P5/6p1/1PK2p2/P7/4R3 w - - 0 50|e1g1 f3f2 g1f1 g4g3 c3d2 c6b5
0402R|promocao|2223|7k/p6p/1p1rrp2/3P4/2P1b3/1P2R1P1/P4p1P/K4R2 b - - 1 37|e4g2 d5e6 g2f1 e6e7 f1c4 e7e8q
01M2U|promocao|2242|1k5r/pp4p1/7r/3p2p1/3P2R1/2P1pP1P/PP2Bb2/K6R w - - 0 38|e2f1 h6h3 f1h3 e3e2 h1b1 h8h3
08kOh|promocao|2258|6kr/4q2p/1p4pQ/p1pP4/P1P2RP1/1P2p1K1/6P1/8 w - - 0 39|g3f3 e3e2 d5d6 e2e1n f3g3 e7d6
03owL|promocao|2260|5kr1/2q2pp1/5b2/3RnP2/4PB2/1r5P/1p2B1Q1/1K4R1 w - - 0 32|g2h2 c7a7 f4e5 a7a1 b1c2 b2b1q
01Tpw|promocao|2286|r3r1k1/p4ppp/8/3Q4/3P4/Ppp2N2/K1b2PPP/3R3R w - - 0 24|a2a1 b3b2 a1a2 c2d1 h1d1 c3c2
06nUb|promocao|2294|1k1q3r/pp2b3/3p1p2/3P4/1P2PpP1/P5p1/2Q1BPP1/2R2RK1 w - - 2 30|f2g3 d8b6 f1f2 f4g3 c2c7 b6c7 c1c7 g3f2 g1f2 b8c7
05GEW|promocao|2298|8/6pp/5p2/kbp5/3pPP2/P5PP/3KB3/8 b - - 1 30|b5e2 d2e2 a5a4 e4e5 a4b3 e5e6 b3c2 e6e7 d4d3 e2e3 d3d2 e7e8q
07Oac|promocao|2318|8/1r6/p1PBPk2/8/4p3/8/1P5P/7K b - - 0 39|b7b2 d6e5 f6e5 c6c7 b2c2 e6e7 c2c7 e7e8q
05cEL|promocao|2331|3r2k1/5p1p/2q2bp1/2Npp3/pPn5/1Q2PB1P/5PP1/3R2K1 w - - 0 29|b3c4 d5c4 d1d8 f6d8 f3c6 a4a3 c6b5 a3a2
06QwF|promocao|2405|4kb2/8/4PP2/6N1/1pp4p/2P2K2/P7/8 w - - 1 41|c3b4 c4c3 e6e7 c3c2 e7f8r e8f8
0B4kv|promocao|2464|3r4/5kpp/P2b2p1/1B6/4R3/1P3n2/3P1PKP/8 b - - 1 30|f3d2 e4e8 d8e8 b5e8 f7e8 a6a7
4v7gT|sacrificio|903|1r6/1bpk1p2/p1p1p3/3p3q/1Q6/2PBP1P1/PP1K1PP1/R7 w - - 7 24|d3a6 b7a6 b4b8 h5e2
28XiR|sacrificio|917|4r1k1/pp1b3q/2p2rp1/3pRpQn/3P1P2/2P2NP1/PP5P/4R1K1 b - - 7 23|f6e6 e5e6 d7e6 e1e6 e8e6 g5d8
4GLFD|sacrificio|925|r5k1/1p3pp1/pq4bp/4Q3/8/2Bp3P/PP3PP1/4R1K1 b - - 2 27|b6f6 e5e8 a8e8 e1e8 g8h7 c3f6
5SuYk|sacrificio|949|r3k2r/p4ppp/bq2p3/3pP3/4nP2/5N2/PP2N1PP/R2Q1R1K b kq - 3 16|e4f2 f1f2 b6f2 d1a4
4ysSF|sacrificio|966|8/1p1r1k2/4b1pB/1P3p2/3q4/2Q5/5PP1/1R4K1 w - - 7 37|c3c8 d4d1 b1d1 d7d1 g1h2 e6c8
3tcXv|sacrificio|979|8/4b3/4P2p/5Kp1/N5P1/1p5P/2k5/8 b - - 13 59|b3b2 a4b2 c2b2 f5g6
5woLA|sacrificio|981|r1b1k1r1/pp3p1p/2pp4/8/B2B4/3P3q/PPP2PP1/RN1Q2K1 w q - 0 17|g2g3 g8g3 f2g3 h3g3
3Sw2k|sacrificio|991|1r4k1/5p1p/2p1p1p1/p7/PqPQ4/1P1R1P2/1K4PP/8 b - - 8 30|b4a4 d4d8 b8d8 d3d8 g8g7 b3a4
0a7ao|sacrificio|1075|6r1/pp1k4/3qpp2/7p/2pP2rP/P1P1Q1P1/1P3P2/3RR1K1 w - - 4 24|e3f3 g4g3 f2g3 g8g3
0MLvP|sacrificio|1214|5r1k/pp4pp/3p4/7r/4R3/1QP4P/PP3qP1/3R2K1 w - - 0 27|g1h1 h5h3 g2h3 f2f3
0Fl0Q|sacrificio|1240|4Q3/pp2b1rk/4p1B1/8/1nPP3P/q7/3R4/5K2 b - - 1 41|h7h6 e8h8 h6g6 d2g2
024CA|sacrificio|1242|r5k1/p3prb1/4Bnp1/3p3P/q1nP1B2/1p2PPN1/PRp4R/K3Q3 w - - 1 26|h5g6 c4b2 g6f7 g8f8 a1b2 a4a2
0E5uy|sacrificio|1249|r6r/pp5k/2p1b1qp/8/3Q4/4RP2/P1P3PP/4R1K1 b - - 2 26|h8e8 e3e6 e8e6 d4d7
0jEoV|sacrificio|1265|r5k1/2p2ppp/2Np2n1/2nP1q1P/r4P2/PpQ3P1/1P2B3/1K1RR3 w - - 1 28|b1a1 a4a3 b2a3 a8a3 a1b2 a3a2
0zNUA|sacrificio|1301|r5k1/ppp3q1/4p1p1/3p1b2/8/3PQ1R1/PPP3K1/5R2 b - - 3 27|b7b6 f1f5 e6f5 e3e6 g8f8 g3g6 g7g6 e6g6
0rWcA|sacrificio|1327|2kr3r/ppq1b3/5n2/2p3pp/N2p4/1P6/P1P2PPP/R1BQR1K1 w - - 0 18|c1g5 f6g4 g5e7 c7h2
0YbO3|sacrificio|1349|5rk1/4R2p/3Q2p1/2nP1r2/P2q1P2/1P1p2P1/6B1/3R1K2 w - - 6 33|d6c7 f5f4 g3f4 f8f4 c7f4 d4f4
0xYWr|sacrificio|1351|r4rk1/1p3p1p/1p3Bp1/3pP2Q/4q1R1/5n2/PP3P1P/R4K2 b - - 3 24|f3h2 h5h2 e4g4 h2h6 g4h3 h6h3
1538H|sacrificio|1365|1R6/8/4p3/2KpPb2/2pB1P2/k1Pr4/8/8 w - - 27 56|c5d6 d3d4 c3d4 c4c3
09MHa|sacrificio|1379|1r4k1/5p1p/2Q1p1pb/3pP3/3P4/3qPN1P/5KP1/4R3 w - - 1 27|e1e2 h6e3 e2e3 b8b2
09WMe|sacrificio|1428|r2q1rk1/pb3ppp/1pp2n2/8/8/2NB3R/PPP2PPP/R2Q2K1 b - - 4 15|d8c7 d3h7 f6h7 d1h5 f7f6 h5h7
01MRs|sacrificio|1430|r5k1/p2qppbp/1p1p1np1/2p5/2Pn4/P1NP2PP/1P2PP2/1RBQ1RK1 w - - 0 14|e2e3 d7h3 e3d4 f6g4 d1g4 h3g4
04ahy|sacrificio|1436|3r3k/6pp/4Qp2/1Pq5/P7/1P1r1n2/5PPP/R1R3K1 w - - 3 34|g1h1 c5c1 a1c1 d3d1
00GVf|sacrificio|1458|2b2k2/6q1/pn4p1/1rp2p2/8/8/1P2Q1P1/1K2R2R b - - 3 32|c8d7 h1h8 g7h8 e2e7 f8g8 e7d8
09Bs6|sacrificio|1478|r3r1k1/pp3pp1/7p/2pN4/3pP1b1/PB1P1q2/1PPQ1P2/R3K1R1 w Q - 1 19|d5c7 e8e4 d3e4 f3e4 d2e3 d4e3
02HYo|sacrificio|1574|2rr2k1/pp3ppp/2n5/3p4/QP6/P3P3/1q2NPPP/2R2RK1 w - - 1 20|e2d4 c6d4 c1c8 d4e2 g1h1 d8c8
02iyq|sacrificio|1604|4r1k1/pp3p1p/q1p2Np1/3nP1Q1/8/1P1P3P/P3R1P1/7K b - - 1 28|d5f6 e5f6 e8e2 g5h6 e2e1 h1h2 e1h1 h2h1 c6c5 h6g7
07yl7|sacrificio|1640|2r2rk1/1q3pbp/p4pp1/1p1Np3/8/1Q1R1P2/PPP2P1P/3R2K1 b - - 5 19|f8e8 d5f6 g7f6 d3d7 b7d7 d1d7
06nTl|sacrificio|1668|r2q1rk1/pp3ppp/2bPp3/3p1n2/3N1Q2/P7/1PPB1PPP/R4RK1 b - - 4 17|d8d6 d4f5 d6f4 f5e7 g8h8 d2f4
05uHR|sacrificio|1686|3q1rk1/p4pp1/1n1b1n1p/2pPp3/Q7/1BPPBP2/Pr1N1P1P/R3K2R w KQ - 2 16|a4a3 b2d2 e1d2 c5c4 a3a6 c4b3
00Nqd|sacrificio|1755|8/p7/5P2/PP1bp3/4N3/K2p4/2k5/8 b - - 0 48|d3d2 e4d2 c2d2 b5b6 a7b6 a5b6
02IwQ|sacrificio|1765|r1q2r1k/pppb2p1/2nb1n1p/4ppN1/4P3/1QP3P1/PP1N1PBP/R1B2RK1 w - - 2 13|g5f7 f8f7 b3f7 d7e6 f7f6 g7f6
001xO|sacrificio|1806|k1r1b3/p1r1nppp/1p1qpn2/2Np4/1P1P4/PQRBPN2/5PPP/2R3K1 w - - 0 19|d3a6 b6c5 a6c8 c5c4
033Z0|sacrificio|1826|2rbBR2/pk6/bp2p3/3pP3/8/2P1B3/PP4PP/6K1 w - - 8 28|e8f7 d8g5 f8c8 g5e3 g1h1 b7c8
005f3|sacrificio|1873|r5k1/2p1pp2/pp4p1/1q1r4/5P2/2QP2R1/PP6/1K4R1 b - - 0 32|d5h5 g3g6 f7g6 g1g6 g8f7 c3g7 f7e8 g7g8 e8d7 g8e6 d7d8 g6g8
06Fnc|sacrificio|1896|k6Q/pp6/3bq3/PPrN1p2/4p3/6Pp/5P1P/3R2K1 b - - 3 34|d6b8 d5b6 a7b6 a5b6 e6b6 d1a1
00CXr|sacrificio|1931|r2k2nr/pp2qBb1/3p3p/Q5p1/3n1B2/2N2R2/PPP3P1/R5K1 b - - 1 18|b7b6 a5d5 d4f3 g2f3 a8c8 f4d6
0542a|sacrificio|1970|r1bq2nr/pppp1kpp/8/2b1N3/3nPp2/8/PPP3PP/RNBQK2R b KQ - 1 7|f7e6 d1g4 e6e5 c1f4
03A1J|sacrificio|2042|7k/1p1r2p1/p2P3p/2P5/P1P5/4B2P/1R4PK/5r2 b - - 2 37|f1e1 b2b7 d7b7 c5c6
01Xw1|sacrificio|2083|r2q1r2/3b1pk1/p2p1n2/npp1pPN1/4P1PQ/PBPP3P/2P5/R4RK1 b - - 2 19|f8h8 g5e6 d7e6 h4g5 g7f8 f5e6
02yr2|sacrificio|2091|7r/5pk1/p5p1/1p6/5NQ1/3R1P2/7q/5K2 b - - 8 39|h2c2 f4e6 f7e6 d3d7 g7f6 g4d4
00vf5|sacrificio|2146|r1b1kbnr/1pqp1ppp/p1n1p3/8/2BNP3/P1N5/1PP2PPP/R1BQK2R b KQkq - 0 7|g8e7 d4b5 a6b5 c3b5 c7b8 b5d6
019PB|sacrificio|2177|5rk1/5p1p/1qp2p2/p2pb2Q/Pr6/1P5P/4R1P1/4RN1K b - - 2 32|b4b3 e2e5 f6e5 h5g5 g8h8 g5f6
01WWp|sacrificio|2187|r4r2/5pkp/p4npN/2bbB3/7Q/Pq1B1P1P/6P1/R6K b - - 2 26|c5e7 h6f5 g6f5 h4g5
026QC|sacrificio|2260|2r5/R7/1p5p/1kq1pr2/1N1p4/P2P1p2/1PP4P/2K2Q2 b - - 0 36|c8c7 a3a4 b5b4 f1e1 c5c3 b2c3
08WWs|sacrificio|2265|6k1/2p2pq1/1p1pnR1p/1P4pQ/2P1P3/3PB1PP/r3n1BK/8 w - - 3 38|e4e5 e2f4 g3f4 g5f4 e3f2 a2f2
020fP|sacrificio|2266|r3qrk1/p1N3p1/6pp/2bpP3/2p3P1/P1P3PP/1P2Q3/R3R1K1 w - - 2 25|g1h1 e8c6 c7a8 f8f2
07FUV|sacrificio|2306|2k1r3/pbqp4/1p1B4/2pR4/1PP2Q2/P3P3/4Br1P/5R1K b - - 1 26|b7d5 c4d5 f2f4 e2a6 c8d8 d6c7
0B04i|sacrificio|2316|rn1q1rk1/4bppp/4p3/pN1nR3/P2N4/5Q2/1P1B1PPP/4R1K1 b - - 4 19|b8d7 e5d5 e6d5 d4c6
01JEA|sacrificio|2328|5rkr/1QN5/4R3/p7/P1Pp4/1B1q3P/1P4P1/6K1 w - - 1 44|c4c5 f8f1 g1h2 h8h3 g2h3 f1f2 b7g2 f2g2 h2g2 d3b3
074jX|sacrificio|2352|r4rk1/ppq2p1p/2b1pPpb/3p4/3Q2N1/2N5/PPP2PPP/R3K2R b KQ - 4 15|c7f4 c3e2 f4d4 g4h6 g8h8 e2d4
05FjS|sacrificio|2368|8/r3k1p1/4p3/ppQb2N1/2pP2pP/2P5/PP1q1rP1/1K2R2R b - - 8 29|e7f6 e1e6 d5e6 g5e4
0CwfG|sacrificio|2396|4r3/1pp4k/p2p1b1p/3PnPp1/1PP2pPq/5P1P/P5QK/1BR2R2 w - - 3 27|g2f2 e5f3 f2f3 e8e3 f3g2 e3g3 f1f3 g3g2
04JfE|sacrificio|2424|r2qr1k1/5pb1/1p1p1n2/p2P1QBp/7R/P1N4P/1PP3PN/6K1 w - - 1 23|h4h5 f6h5 g5d8 g7d4
09oaI|sacrificio|2533|rn3rk1/pbpp3p/1p2pqpQ/4N3/2B1nP2/P7/1PP3PP/RN3RK1 b - - 0 13|d7d6 f4f5 f6e5 c4e6 e5e6 f5e6
097kn|sacrificio|2538|4r1k1/pp2n1p1/q6p/2p1N3/3PQ3/2P3Pb/PP1B1K1P/4R3 w - - 1 23|e5g6 a6g6 e4g6 e8f8 f2e2 e7g6
`.trim().split('\n').map((l) => { const [id, tema, forca, fen, lances] = l.split('|'); return { id, tema, forca: Number(forca), fen, lances: lances.split(' ') }; });
