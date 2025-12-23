import { memo } from "react";
import { FieldArray } from "formik";
import GoogleIcon from "../../additional/GoogleIcon/GoogleIcon";

function FormDocuments({ data, formik, value, disableInput = false }) {
  if (!disableInput) {
    return (
      <fieldset hidden={value !== "Documents"}>
        <legend>Сопутсвующие Документы</legend>
        <FieldArray
          validateOnChange={false}
          name="documents"
          render={(arrayHelper) => (
            <div>
              <div onClick={() => arrayHelper.insert(0, ``)}>
                <GoogleIcon icon={`add_box`} />
              </div>
              <div className="contentDocuments">
                {data &&
                  data.map((el, index) => {
                    return (
                      <div className="wrapperDocuments" key={index}>
                        <div>
                          <ul>
                            <li>{el ? el.name : `файл не выбран`}</li>
                            {el && <li>`Размер : ${el.size / 1000000} Mb`</li>}
                          </ul>
                        </div>
                        {!el ? (
                          <div>
                            <label htmlFor="documents" className="inputDocuments">
                              Добавьте файлы
                            </label>
                            <input
                              multiple={true}
                              type="file"
                              id="documents"
                              className="inputfile"
                              onChange={(e) => formik.setFieldValue(`documents.${index}`, e.target.files[0])}
                            />
                          </div>
                        ) : (
                          <div>
                            <GoogleIcon icon={`delete`} title={`удалить`} onClick={() => arrayHelper.remove(index)} />
                            <a download href={`тутссылка на сохранеынй файл`}>
                              <GoogleIcon icon={`download`} title={`скачать`} />
                            </a>
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        />
      </fieldset>
    );
  } else {
    return (
      <fieldset hidden={value !== "Documents"}>
        <legend>Сопутсвующие Документы</legend>
        <div>
          <div className="contentDocuments">
            {data &&
              data.map((el, index) => {
                return (
                  <div className="wrapperDocuments" key={index}>
                    <div>
                      <ul>
                        <li>{el ? el.name : `файл не выбран`}</li>
                        {el && <li>`Размер : ${el.size / 1000000} Mb`</li>}
                      </ul>
                    </div>
                    {!el ? (
                      <div>
                        <label htmlFor="documents" className="inputDocuments">
                          Добавьте файлы
                        </label>
                        <input
                          multiple={true}
                          type="file"
                          id="documents"
                          className="inputfile"
                          onChange={(e) => formik.setFieldValue(`documents.${index}`, e.target.files[0])}
                        />
                      </div>
                    ) : (
                      <div>
                        <a download href={`тутссылка на сохранеынй файл`}>
                          <GoogleIcon icon={`download`} title={`скачать`} />
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        </div>
      </fieldset>
    );
  }
}
export default memo(FormDocuments);
