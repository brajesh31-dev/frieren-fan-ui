# Coin Purse: working usage tutorial

Calculate fictional currency from denominations of 1, 5 and 10 model points and break a ten-token coin into two fives without changing total.

Denomination counts [2,1,2] for points1,5,10 give27. Per-denomination count capped12. Exchange consumes one ten, adds two fives, conserves points and increases coin count by one.

Click Exchange ten for two fives to retain27 points and reach6 COINS. Empty purse clears counts and disables exchange; observe +/- disabled boundaries.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#break`.

Expected `#summary` = **6 COINS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional model points only, no currency, payment, market or financial advice.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
