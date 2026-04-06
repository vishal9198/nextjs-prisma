import ButtonComponent from "@/component/Button";
export const SigninComponent = () => {
  return (
    <div className="h-screen flex  flex-col justify-center">
      <div className="flex justify-center ">
        <a
          href="#"
          className="block max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-green-100"
        >
          <div className="px-10">
            <div className="text-3xl font-extrabold">Sign in</div>
          </div>
          <div className="pt-2">
            <LabelledInput label="Username" placeholder="vkg@gmail.com" />
            <LabelledInput
              label={"Password"}
              type={"password"}
              placeholder="123456"
            />
            <ButtonComponent />
          </div>
        </a>
      </div>
    </div>
  );
};

interface LabelledInput {
  label: string;
  placeholder: string;
  type?: string;
}
function LabelledInput({ label, placeholder, type }: LabelledInput) {
  return (
    <div>
      <label className="block mb-2 text-sm text-black font-semibold pt-4">
        {label}
      </label>
      <input
        type={type || "text"}
        id="first_name"
        className="bg-gray-50 border border-grey-900 text-grey-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
        placeholder={placeholder}
        required
      />
    </div>
  );
}
