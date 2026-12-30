import type { LabRecords } from "./types";

export const records: LabRecords = {
    Exp1: {
        aim: "To design and simulate the basic logic gates using Verilog HDL.",
        algorithm: [
            {
                title: "AND gate (andgate.v)",
                steps: [
                    "Start.",
                    "Declare the module AND_GATE with inputs A and B and output Y.",
                    "Use dataflow modelling with a continuous assignment.",
                    "Assign Y = A AND B.",
                    "End the module.",
                    "Simulate the module for all input combinations and verify the output against the truth table.",
                    "Stop.",
                ],
            },
            {
                title: "OR gate (orgate.v)",
                steps: [
                    "Start.",
                    "Declare the module OR_GATE with inputs A and B and output Y.",
                    "Use dataflow modelling with a continuous assignment.",
                    "Assign Y = A OR B.",
                    "End the module.",
                    "Simulate the module for all input combinations and verify the output against the truth table.",
                    "Stop.",
                ],
            },
            {
                title: "NOT gate (notgate.v)",
                steps: [
                    "Start.",
                    "Declare the module NOT_GATE with input A and output Y.",
                    "Use dataflow modelling with a continuous assignment.",
                    "Assign Y = NOT A.",
                    "End the module.",
                    "Simulate the module for A = 0 and A = 1 and verify the output against the truth table.",
                    "Stop.",
                ],
            },
            {
                title: "NAND gate (nandgate.v)",
                steps: [
                    "Start.",
                    "Declare the module NAND_GATE with inputs A and B and output Y.",
                    "Use dataflow modelling with a continuous assignment.",
                    "Assign Y = NOT (A AND B).",
                    "End the module.",
                    "Simulate the module for all input combinations and verify the output against the truth table.",
                    "Stop.",
                ],
            },
            {
                title: "NOR gate (norgate.v)",
                steps: [
                    "Start.",
                    "Declare the module NOR_GATE with inputs A and B and output Y.",
                    "Use dataflow modelling with a continuous assignment.",
                    "Assign Y = NOT (A OR B).",
                    "End the module.",
                    "Simulate the module for all input combinations and verify the output against the truth table.",
                    "Stop.",
                ],
            },
            {
                title: "XOR gate (xorgate.v)",
                steps: [
                    "Start.",
                    "Declare the module XOR_GATE with inputs A and B and output Y.",
                    "Use dataflow modelling with a continuous assignment.",
                    "Assign Y = A XOR B.",
                    "End the module.",
                    "Simulate the module for all input combinations and verify the output against the truth table.",
                    "Stop.",
                ],
            },
            {
                title: "XNOR gate (xnorgate.v)",
                steps: [
                    "Start.",
                    "Declare the module XNOR_GATE with inputs A and B and output Y.",
                    "Use dataflow modelling with a continuous assignment.",
                    "Assign Y = NOT ((NOT A AND B) OR (A AND NOT B)), which is A XNOR B.",
                    "End the module.",
                    "Simulate the module for all input combinations and verify the output against the truth table.",
                    "Stop.",
                ],
            },
        ],
        output: [
            {
                title: "AND gate (andgate.v)",
                text: "A B | Y\n0 0 | 0\n0 1 | 0\n1 0 | 0\n1 1 | 1",
            },
            {
                title: "OR gate (orgate.v)",
                text: "A B | Y\n0 0 | 0\n0 1 | 1\n1 0 | 1\n1 1 | 1",
            },
            {
                title: "NOT gate (notgate.v)",
                text: "A | Y\n0 | 1\n1 | 0",
            },
            {
                title: "NAND gate (nandgate.v)",
                text: "A B | Y\n0 0 | 1\n0 1 | 1\n1 0 | 1\n1 1 | 0",
            },
            {
                title: "NOR gate (norgate.v)",
                text: "A B | Y\n0 0 | 1\n0 1 | 0\n1 0 | 0\n1 1 | 0",
            },
            {
                title: "XOR gate (xorgate.v)",
                text: "A B | Y\n0 0 | 0\n0 1 | 1\n1 0 | 1\n1 1 | 0",
            },
            {
                title: "XNOR gate (xnorgate.v)",
                text: "A B | Y\n0 0 | 1\n0 1 | 0\n1 0 | 0\n1 1 | 1",
            },
        ],
        outputKind: "run",
        result: "The basic logic gates AND, OR, NOT, NAND, NOR, XOR and XNOR were designed and simulated using Verilog HDL, and the outputs were verified against their truth tables.",
        fixes: [
            { file: "andgate.v", note: "It used the logical operator && instead of the bitwise operator &, which is the correct operator for a gate, so it was changed to &. The file ended with 'endmodule;', and the stray semicolon is rejected by strict Verilog tools, so it was removed." },
            { file: "orgate.v", note: "It used the logical operator || instead of the bitwise operator |, which is the correct operator for a gate, so it was changed to |. The file ended with 'endmodule;', and the stray semicolon is rejected by strict Verilog tools, so it was removed." },
            { file: "notgate.v", note: "The file ended with 'endmodule;', and the stray semicolon is rejected by strict Verilog tools, so it was removed." },
            { file: "nandgate.v", note: "It used the logical operator && instead of the bitwise operator &, which is the correct operator for a gate, so it was changed to &. The file ended with 'endmodule;', and the stray semicolon is rejected by strict Verilog tools, so it was removed." },
            { file: "norgate.v", note: "It used the logical operator || instead of the bitwise operator |, which is the correct operator for a gate, so it was changed to |. The file ended with 'endmodule;', and the stray semicolon is rejected by strict Verilog tools, so it was removed." },
            { file: "xorgate.v", note: "It used '^^', which is not a Verilog operator (it only worked because it was read as a XOR with a reduction XOR), so it was changed to the XOR operator ^. The file ended with 'endmodule;', and the stray semicolon is rejected by strict Verilog tools, so it was removed." },
            { file: "xnorgate.v", note: "It used the logical operators && and || instead of the bitwise operators & and |, which are the correct gate operators, so they were changed. The file ended with 'endmodule;', and the stray semicolon is rejected by strict Verilog tools, so it was removed." },
        ],
    },
    Exp2: {
        aim: "To design and simulate half adder, full adder, half subtractor and full subtractor circuits using Verilog HDL.",
        algorithm: [
            {
                title: "Half adder (halfadder.v)",
                steps: [
                    "Start.",
                    "Declare the module HALF_ADDER with inputs a and b and outputs sum and carry.",
                    "Use dataflow modelling with continuous assignments.",
                    "Assign sum = a XOR b.",
                    "Assign carry = a AND b.",
                    "End the module.",
                    "Simulate the module for all input combinations and verify the outputs against the truth table.",
                    "Stop.",
                ],
            },
            {
                title: "Full adder (full_adder.v)",
                steps: [
                    "Start.",
                    "Declare the module full_adder with inputs a, b and c and outputs cout and sum.",
                    "Use dataflow modelling with continuous assignments.",
                    "Assign sum = (a XOR b) XOR c.",
                    "Assign cout = (a AND b) OR ((a XOR b) AND c).",
                    "End the module.",
                    "Simulate the module for all eight input combinations and verify the outputs against the truth table.",
                    "Stop.",
                ],
            },
            {
                title: "Half subtractor (halfsub.v)",
                steps: [
                    "Start.",
                    "Declare the module HALF_SUB with inputs a and b and outputs diff and borr.",
                    "Use dataflow modelling with continuous assignments.",
                    "Assign diff = a XOR b.",
                    "Assign borr = (NOT a) AND b.",
                    "End the module.",
                    "Simulate the module for all input combinations and verify the outputs against the truth table.",
                    "Stop.",
                ],
            },
            {
                title: "Full subtractor (full_sub.v)",
                steps: [
                    "Start.",
                    "Declare the module full_sub with inputs a, b and bin and outputs d and bout.",
                    "Use dataflow modelling with continuous assignments.",
                    "Assign d = a XOR b XOR bin.",
                    "Assign bout = ((NOT a) AND b) OR (NOT (a XOR b) AND bin).",
                    "End the module.",
                    "Simulate the module for all eight input combinations and verify the outputs against the truth table.",
                    "Stop.",
                ],
            },
        ],
        output: [
            {
                title: "Half adder (halfadder.v)",
                text: "a b | sum carry\n0 0 |  0     0\n0 1 |  1     0\n1 0 |  1     0\n1 1 |  0     1",
            },
            {
                title: "Full adder (full_adder.v)",
                text: "a b c | sum cout\n0 0 0 |  0    0\n0 0 1 |  1    0\n0 1 0 |  1    0\n0 1 1 |  0    1\n1 0 0 |  1    0\n1 0 1 |  0    1\n1 1 0 |  0    1\n1 1 1 |  1    1",
            },
            {
                title: "Half subtractor (halfsub.v)",
                text: "a b | diff borr\n0 0 |  0    0\n0 1 |  1    1\n1 0 |  1    0\n1 1 |  0    0",
            },
            {
                title: "Full subtractor (full_sub.v)",
                text: "a b bin | d bout\n0 0  0  | 0  0\n0 0  1  | 1  1\n0 1  0  | 1  1\n0 1  1  | 0  1\n1 0  0  | 1  0\n1 0  1  | 0  0\n1 1  0  | 0  0\n1 1  1  | 1  1",
            },
        ],
        outputKind: "run",
        result: "The half adder, full adder, half subtractor and full subtractor were designed and simulated using Verilog HDL, and the outputs were verified against their truth tables.",
        fixes: [
            { file: "halfadder.v", note: "It used '^^', which is not a Verilog operator (it only worked because it was read as a XOR with a reduction XOR), so it was changed to the XOR operator ^. The file ended with 'endmodule;', and the stray semicolon is rejected by strict Verilog tools, so it was removed." },
            { file: "halfsub.v", note: "It used '^^', which is not a Verilog operator (it only worked because it was read as a XOR with a reduction XOR), so it was changed to the XOR operator ^. The file ended with 'endmodule;', and the stray semicolon is rejected by strict Verilog tools, so it was removed." },
        ],
    },
    Exp3: {
        aim: "To design and simulate D, T, SR and JK flip-flops using Verilog HDL.",
        algorithm: [
            {
                title: "D flip-flop (DFF.v)",
                steps: [
                    "Start.",
                    "Declare the module dff with inputs d and clk and outputs q and q1 (complement of q), declared as reg.",
                    "In an initial block, set q = 0 and q1 = 1.",
                    "Use behavioural modelling with an always block triggered on the positive edge of clk.",
                    "On each rising edge, assign q = d and q1 = NOT d.",
                    "End the module.",
                    "Simulate the module with a clock and different values of d, and verify the outputs against the characteristic table.",
                    "Stop.",
                ],
            },
            {
                title: "T flip-flop (TFF.v)",
                steps: [
                    "Start.",
                    "Declare the module tff with inputs t and clk and outputs q and q1 (complement of q), declared as reg.",
                    "In an initial block, set q = 0 and q1 = 1.",
                    "Use behavioural modelling with an always block triggered on the positive edge of clk.",
                    "If t = 0, keep q and q1 unchanged.",
                    "Otherwise, toggle the outputs: q = NOT q and q1 = NOT q1.",
                    "End the module.",
                    "Simulate the module with a clock and different values of t, and verify the outputs against the characteristic table.",
                    "Stop.",
                ],
            },
            {
                title: "SR flip-flop (srff.v)",
                steps: [
                    "Start.",
                    "Declare the module srff with inputs s, r and clk and outputs q and q1 (complement of q), declared as reg.",
                    "In an initial block, set q = 0 and q1 = 1.",
                    "Use behavioural modelling with an always block triggered on the positive edge of clk.",
                    "Use a case statement on {s, r} to select the next state.",
                    "If s = 0 and r = 0, hold the previous state of q and q1.",
                    "If s = 0 and r = 1, reset the flip-flop: q = 0 and q1 = 1.",
                    "If s = 1 and r = 0, set the flip-flop: q = 1 and q1 = 0.",
                    "If s = 1 and r = 1, the state is invalid, so set q and q1 to x.",
                    "End the module.",
                    "Simulate the module with a clock and all combinations of s and r, and verify the outputs against the characteristic table.",
                    "Stop.",
                ],
            },
            {
                title: "JK flip-flop (JK_FF.v)",
                steps: [
                    "Start.",
                    "Declare the module jkff with inputs j, k and clk and outputs q and q1 (complement of q), declared as reg.",
                    "In an initial block, set q = 0 and q1 = 1.",
                    "Use behavioural modelling with an always block triggered on the positive edge of clk.",
                    "Use a case statement on {j, k} to select the next state.",
                    "If j = 0 and k = 0, hold the previous state of q and q1.",
                    "If j = 0 and k = 1, reset the flip-flop: q = 0 and q1 = 1.",
                    "If j = 1 and k = 0, set the flip-flop: q = 1 and q1 = 0.",
                    "If j = 1 and k = 1, toggle the outputs: q = NOT q and q1 = NOT q1.",
                    "End the module.",
                    "Simulate the module with a clock and all combinations of j and k, and verify the outputs against the characteristic table.",
                    "Stop.",
                ],
            },
        ],
        output: [
            {
                title: "D flip-flop (DFF.v)",
                text: "clk d | q q1\ninit  | 0 1\n ^  1 | 1 0\n ^  1 | 1 0\n ^  0 | 0 1\n ^  1 | 1 0\n ^  0 | 0 1\n ^  0 | 0 1",
            },
            {
                title: "T flip-flop (TFF.v)",
                text: "clk t | q q1\ninit  | 0 1\n ^  0 | 0 1\n ^  1 | 1 0\n ^  1 | 0 1\n ^  0 | 0 1\n ^  1 | 1 0\n ^  0 | 1 0",
            },
            {
                title: "SR flip-flop (srff.v)",
                text: "clk s r | q q1\ninit    | 0 1\n ^  0 0 | 0 1\n ^  1 0 | 1 0\n ^  0 0 | 1 0\n ^  0 1 | 0 1\n ^  0 0 | 0 1\n ^  1 1 | x x",
            },
            {
                title: "JK flip-flop (JK_FF.v)",
                text: "clk j k | q q1\ninit    | 0 1\n ^  0 0 | 0 1\n ^  1 0 | 1 0\n ^  0 0 | 1 0\n ^  1 1 | 0 1\n ^  1 1 | 1 0\n ^  0 1 | 0 1",
            },
        ],
        outputKind: "run",
        result: "The D, T, SR and JK flip-flops were designed and simulated using Verilog HDL, and the outputs were verified against their characteristic tables.",
        fixes: [
            { file: "srff.v", note: "When s = 0 and r = 0 the flip-flop set q to 1 instead of holding its state, which also left q and q1 both at 1. It now keeps q unchanged (q = q), so the previous state is held." },
        ],
    },
    Exp4: {
        aim: "To design and simulate a 4 to 1 multiplexer and a 1 to 4 demultiplexer using Verilog HDL.",
        algorithm: [
            {
                title: "4 to 1 multiplexer (4x1mux.v)",
                steps: [
                    "Start.",
                    "Declare the module mux with a 4-bit data input in[3:0], select inputs s1 and s0, and output out.",
                    "Use dataflow modelling with a continuous assignment.",
                    "Form one product term per data input, enabled by its select combination: (NOT s1 AND NOT s0 AND in[0]), (NOT s1 AND s0 AND in[1]), (s1 AND NOT s0 AND in[2]) and (s1 AND s0 AND in[3]).",
                    "Assign out = the OR of the four product terms, so the input selected by s1 s0 appears at the output.",
                    "End the module.",
                    "Simulate the module for all select combinations and verify the output against the truth table.",
                    "Stop.",
                ],
            },
            {
                title: "1 to 4 demultiplexer (demux.v)",
                steps: [
                    "Start.",
                    "Declare the module demux with data input in, select inputs s1 and s0, and a 4-bit output out[3:0].",
                    "Use dataflow modelling with continuous assignments.",
                    "Assign out[0] = NOT s1 AND NOT s0 AND in.",
                    "Assign out[1] = NOT s1 AND s0 AND in.",
                    "Assign out[2] = s1 AND NOT s0 AND in.",
                    "Assign out[3] = s1 AND s0 AND in.",
                    "End the module.",
                    "Simulate the module for all select combinations with in = 0 and in = 1, and verify the outputs against the truth table.",
                    "Stop.",
                ],
            },
        ],
        output: [
            {
                title: "4 to 1 multiplexer (4x1mux.v)",
                text: "in   s1 s0 | out\n1010  0  0 |  0\n1010  0  1 |  1\n1010  1  0 |  0\n1010  1  1 |  1\n0110  0  0 |  0\n0110  0  1 |  1\n0110  1  0 |  1\n0110  1  1 |  0",
            },
            {
                title: "1 to 4 demultiplexer (demux.v)",
                text: "in s1 s0 | out[3:0]\n0  0  0  |  0000\n0  0  1  |  0000\n0  1  0  |  0000\n0  1  1  |  0000\n1  0  0  |  0001\n1  0  1  |  0010\n1  1  0  |  0100\n1  1  1  |  1000",
            },
        ],
        outputKind: "run",
        result: "The 4 to 1 multiplexer and 1 to 4 demultiplexer were designed and simulated using Verilog HDL, and the outputs were verified against their truth tables.",
    },
};
