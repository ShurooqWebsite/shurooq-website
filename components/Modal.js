import { Fragment, useRef } from "react";
import { Dialog, Transition } from "@headlessui/react";
import Image from "next/image";

export default function Modal({ awardsPopup, open, setOpen }) {
  const cancelButtonRef = useRef(null);
  return (
    <div>
      {" "}
      <Transition.Root show={open} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-10"
          initialFocus={cancelButtonRef}
          onClose={setOpen}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
          </Transition.Child>

          <div className="fixed z-10 inset-0 overflow-y-auto">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-40 text-center sm:block sm:p-0">
              {/* This element is to trick the browser into centering the modal contents. */}
              <span
                className="hidden sm:inline-block sm:align-middle sm:h-screen"
                aria-hidden="true"
              >
                &#8203;
              </span>
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                enterTo="opacity-100 translate-y-0 sm:scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              >
                <Dialog.Panel className="relative inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                  <div className="bg-white px-4 pt-5 pb-4 sm:p-6">
                    <div className="sm:flex sm:items-start">
                      {awardsPopup && (
                        <div className="mx-auto flex-shrink-0 flex items-center justify-center h-50 w-50 sm:mx-0 sm:h-50 sm:w-50">
                          <Image
                            alt=""
                            src={`${process.env.baseURL}${awardsPopup.image.data.attributes.url}`}
                            height={"120px"}
                            width={"200px"}
                            className="object-contain max-h-[70px]"
                          />
                        </div>
                      )}
                      <div className="text-center mx-0 sm:mt-0 sm:ml-4 sm:text-left">
                        <div className="mt-2">
                          <p className="text-sm text-gray-500">
                            {awardsPopup &&
                              (awardsPopup.name ||
                                awardsPopup.year ||
                                awardsPopup.awarded_by) && (
                                <div>
                                  <span>
                                    {awardsPopup.name && (
                                      <span>{awardsPopup.name} </span>
                                    )}
                                    {awardsPopup.year && (
                                      <span>, {awardsPopup.year}</span>
                                    )}
                                  </span>
                                  <br></br>
                                  {awardsPopup.awarded_by && (
                                    <div>by : {awardsPopup.awarded_by}</div>
                                  )}
                                </div>
                              )}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition.Root>
    </div>
  );
}
