import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { IsRestoringProvider, useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router";
import UseAxiousSecure from "../../../Hooks/UseAxiousSecure";
import Swal from "sweetalert2";
import UseAuth from "../../../Hooks/useAuth";
import useTrackingLogger from "../../../Hooks/UseTrakingLoger";

const Paymentform = () => {
  const { logTracking } = useTrackingLogger();
  const { user } = UseAuth();
  const [error, seterror] = useState("");
  const stripe = useStripe();
  const elements = useElements();
  const { id } = useParams();
  const Navigate = useNavigate();
  const axiousSecure = UseAxiousSecure();
  const { isPending, data: parcelinfo = {} } = useQuery({
    queryKey: ["parcels", id],
    queryFn: async () => {
      const res = await axiousSecure.get(`/parcels/${id}`);
      return res.data;
    },
  });
  if (isPending) {
    return <span className="loading loading-spinner text-error"></span>;
  }
  console.log(parcelinfo);
  const amount = parcelinfo.cost;
  const amountInCents = amount * 100;
  //  console.log(AmountSent)

  const handelsubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }
    const card = elements.getElement(CardElement);
    if (!card) {
      return;
    }

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });
    if (error) {
      seterror(error.message);
    } else {
      seterror("");
      console.log("paymentMethod", paymentMethod);
    }

    // step 2: payment insate
    const res = await axiousSecure.post("/create-payment-intent", {
      amountInCents,
      id,
    });

    const clientSecret = res.data.clientSecret;
    //step 3:payment insate
    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement),
        billing_details: {
          name: user.displayName,
          email: user.email,
        },
      },
    });
    if (result.error) {
      seterror(result.error.message);
    } else {
      seterror("");
      if (result.paymentIntent.status === "succeeded") {
        console.log("Payment succeeded!");
        const transactionId = result.paymentIntent.id;
        // step 4
        const paymentData = {
          id,
          email: user.email,
          amount,
          transactionId: transactionId,
          paymentMethod: result.paymentIntent.payment_method_types,
        };
        const paymentRes = await axiousSecure.post("/payments", paymentData);
        if (paymentRes.data.insertedId) {
          // ✅ Show SweetAlert with transaction ID
          await Swal.fire({
            icon: "success",
            title: "Payment Successful!",
            html: `<strong>Transaction ID:</strong> <code>${transactionId}</code>`,
            confirmButtonText: "Go to My Parcels",
          });

               await logTracking(
                            {
                                tracking_id: parcelinfo.tracking_id,
                                status: "payment_done",
                                details: `Paid by ${user.displayName}`,
                                updated_by: user.email,
                            }
                        )
          Navigate("/dashbord/Myparcels");
        }
      }
    }
  };
  return (
    <form
      onClick={handelsubmit}
      className="space-y-4 p-6 bg-white rounded-2xl shadow-md w-full max-w-md mx-auto"
    >
      <CardElement className="p-2 border rounded"></CardElement>
      <button
        type="submit"
        className="btn btn-primary w-full"
        disabled={!stripe}
      >
        pay ${amount}
      </button>
      {error && <p className="text-red-600">{error}</p>}
    </form>
  );
};

export default Paymentform;
